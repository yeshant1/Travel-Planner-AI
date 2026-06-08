import sys
import os
import re

def to_snake_case(name):
    # Converts CamelCase / PascalCase to snake_case
    s1 = re.sub('(.)([A-Z][a-z]+)', r'\1_\2', name)
    return re.sub('([a-z0-9])([A-Z])', r'\1_\2', s1).lower()

def generate_jpa_entity(entity_name):
    table_name = to_snake_case(entity_name) + "s" # Pluralized table name
    
    java_template = f"""package com.travelplanner.backend.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "{table_name}")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class {entity_name} {{

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "id", updatable = false, nullable = false)
    private UUID id;

    // TODO: Add fields here for {entity_name} entity

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}}
"""
    return java_template

def main():
    if len(sys.argv) < 2:
        print("Error: Entity name argument missing.")
        print("Usage: python generate_entity.py <EntityName>")
        sys.exit(1)
        
    entity_name = sys.argv[1]
    
    # Simple validation for class name syntax (alphanumeric/PascalCase)
    if not re.match(r'^[A-Z][a-zA-Z0-9]*$', entity_name):
        print(f"Error: Invalid entity name '{entity_name}'. Must start with a capital letter and be alphanumeric.")
        sys.exit(1)
        
    entity_code = generate_jpa_entity(entity_name)
    filename = f"{entity_name}.java"
    
    with open(filename, 'w') as file:
        file.write(entity_code)
        
    print(f"Success: Generated JPA Entity for '{entity_name}' saved to '{filename}'")

if __name__ == "__main__":
    main()
