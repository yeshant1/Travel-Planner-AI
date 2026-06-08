# Entity Generator Tool

This tool generates boilerplate Spring Boot JPA Entity classes for the Travel Planner AI application database models.

## Purpose
To speed up backend development by automatically generating standard Java JPA entity classes with Lombok annotations, primary keys, and audit timestamps.

## Inputs
- **Entity Name**: The name of the entity in PascalCase (e.g., `Trip`, `ItineraryDay`, `UserPreference`).

## Outputs
- **Spring Boot JPA Entity Class**: A fully formatted `.java` file containing the JPA entity with Lombok annotations (`@Entity`, `@Table`, `@Data`, `@NoArgsConstructor`, `@AllArgsConstructor`, `@Builder`).

## Usage
Run the script from the command line, passing the entity name as an argument:

```bash
python generate_entity.py <EntityName>
```

Example:
```bash
python generate_entity.py Trip
```
This will generate `Trip.java` in the output directory.
