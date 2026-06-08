import os
import re
import argparse
import sys

# Regex Patterns
ENTITY_PATTERN = re.compile(r'@Entity\b')
ID_PATTERN = re.compile(r'@Id\s+[\s\S]*?\bprivate\s+(\w+)\s+(\w+)\s*;')
CREATED_AT_PATTERN = re.compile(r'\bprivate\s+\w+\s+createdAt\b')
UPDATED_AT_PATTERN = re.compile(r'\bprivate\s+\w+\s+updatedAt\b')
FIELD_DECLARATION = re.compile(r'\bprivate\s+([\w<>]+)\s+(\w+)\s*;')

# Keywords indicating monetary fields
MONEY_KEYWORDS = ['price', 'budget', 'amount', 'cost', 'fee', 'rate']

def validate_java_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # Skip files that are not JPA Entities
    if not ENTITY_PATTERN.search(content):
        return None

    errors = []
    
    # 1. Ensure UUID is used as primary key
    id_match = ID_PATTERN.search(content)
    if id_match:
        id_type = id_match.group(1)
        id_name = id_match.group(2)
        if id_type != 'UUID':
            errors.append(f"Primary key '{id_name}' must be of type 'UUID', found '{id_type}'")
    else:
        # Check if @Id exists at all
        if '@Id' in content:
            # Let's do a looser search if the formatted pattern didn't match
            id_lines = re.findall(r'@Id\s+(?:@[A-Z]\w*(?:\([^)]*\))?\s*)*private\s+(\w+)\s+\w+', content)
            if id_lines and id_lines[0] != 'UUID':
                errors.append(f"Primary key must be of type 'UUID', found '{id_lines[0]}'")
        else:
            errors.append("No primary key annotated with '@Id' was found")

    # 2. Ensure createdAt field exists
    if not CREATED_AT_PATTERN.search(content):
        errors.append("Missing 'createdAt' audit field")

    # 3. Ensure updatedAt field exists
    if not UPDATED_AT_PATTERN.search(content):
        errors.append("Missing 'updatedAt' audit field")

    # 4. Ensure monetary values use BigDecimal
    fields = FIELD_DECLARATION.findall(content)
    for field_type, field_name in fields:
        name_lower = field_name.lower()
        if any(keyword in name_lower for keyword in MONEY_KEYWORDS):
            # Exclude non-monetary metadata/lookup fields (e.g. budgetTier, rateLimit)
            if any(name_lower.endswith(suffix) for suffix in ['id', 'tier', 'status', 'limit', 'pace']):
                continue
            if field_type != 'BigDecimal':
                errors.append(f"Monetary field '{field_name}' must use 'BigDecimal', found '{field_type}'")

    return errors

def main():
    parser = argparse.ArgumentParser(description="Validate JPA Entities for UUID, Auditing, and BigDecimal.")
    parser.add_argument('--dir', default='../../backend', help="Root directory containing backend Java classes")
    args = parser.parse_args()

    if not os.path.exists(args.dir):
        print(f"Error: Target directory '{args.dir}' does not exist.")
        sys.exit(1)

    has_errors = False
    entity_count = 0

    print("Scanning for JPA entities...")
    for root, _, files in os.walk(args.dir):
        for file in files:
            if file.endswith('.java'):
                filepath = os.path.join(root, file)
                try:
                    errors = validate_java_file(filepath)
                    if errors is not None:
                        entity_count += 1
                        rel_path = os.path.relpath(filepath, args.dir)
                        if errors:
                            print(f"\n[FAIL] {rel_path}:")
                            for err in errors:
                                print(f"  - {err}")
                            has_errors = True
                        else:
                            print(f"[PASS] {rel_path}")
                except Exception as e:
                    print(f"Error reading file {file}: {e}")
                    has_errors = True

    print(f"\nScan complete. Validated {entity_count} entities.")
    if has_errors:
        print("Validation status: FAILED")
        sys.exit(1)
    else:
        print("Validation status: SUCCESS")
        sys.exit(0)

if __name__ == '__main__':
    main()
