# Entity Validation Hook

This hook scans the Java files in the backend codebase to ensure all JPA entities comply with enterprise data guidelines.

## Purpose
Enforces the following rules on any JPA entity:
1. **UUID Primary Keys**: The primary key field (annotated with `@Id`) must be of type `UUID`.
2. **Audit Timestamp (createdAt)**: A `createdAt` field (or annotated with `@CreationTimestamp`) must exist.
3. **Audit Timestamp (updatedAt)**: An `updatedAt` field (or annotated with `@UpdateTimestamp`) must exist.
4. **BigDecimal for Money**: Any field representing monetary values (containing keywords like `price`, `budget`, `amount`, `cost`, `fee`, or `rate`) must use `BigDecimal` as its data type.

## Files
- `validate_entities.py`: The Python scanner script that performs regex-based parsing on all Java classes annotated with `@Entity`.
- `pre-commit`: A template Git pre-commit shell script to automate these checks during development.

## Manual Execution
Run the validation script directly:
```bash
python validate_entities.py --dir ../../backend
```

## Git Hook Setup
To use this as a git pre-commit hook:
1. Copy the `pre-commit` script to your local `.git/hooks/` directory.
2. Make it executable (`chmod +x .git/hooks/pre-commit`).
