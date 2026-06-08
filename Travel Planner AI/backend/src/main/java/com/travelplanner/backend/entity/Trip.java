package com.travelplanner.backend.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(
    name = "trips",
    indexes = {
        @Index(name = "idx_trips_user_id", columnList = "user_id"),
        @Index(name = "idx_trips_status", columnList = "status"),
        @Index(name = "idx_trips_dates", columnList = "start_date, end_date")
    }
)
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Trip {

    public enum TripStatus {
        DRAFT,
        PLANNED,
        ACTIVE,
        COMPLETED,
        CANCELLED
    }

    public enum BudgetTier {
        BUDGET,
        MID_RANGE,
        LUXURY
    }

    public enum TravelPace {
        RELAXED,
        MODERATE,
        FAST_PACED
    }

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "id", updatable = false, nullable = false)
    private UUID id;

    @NotNull(message = "User ID cannot be null")
    @Column(name = "user_id", nullable = false)
    private UUID userId;

    @NotBlank(message = "Destination is required")
    @Size(min = 2, max = 150, message = "Destination must be between 2 and 150 characters")
    @Column(name = "destination", nullable = false, length = 150)
    private String destination;

    @NotNull(message = "Start date cannot be null")
    @FutureOrPresent(message = "Start date must be in the present or future")
    @Column(name = "start_date", nullable = false)
    private LocalDate startDate;

    @NotNull(message = "End date cannot be null")
    @Column(name = "end_date", nullable = false)
    private LocalDate endDate;

    @NotNull(message = "Trip status cannot be null")
    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 20)
    @Builder.Default
    private TripStatus status = TripStatus.DRAFT;

    @NotNull(message = "Budget tier cannot be null")
    @Enumerated(EnumType.STRING)
    @Column(name = "budget_tier", nullable = false, length = 20)
    private BudgetTier budgetTier;

    @NotNull(message = "Travel pace cannot be null")
    @Enumerated(EnumType.STRING)
    @Column(name = "travel_pace", nullable = false, length = 20)
    private TravelPace travelPace;

    @Min(value = 1, message = "Number of travelers must be at least 1")
    @Column(name = "number_of_travelers", nullable = false)
    @Builder.Default
    private Integer numberOfTravelers = 1;

    @Size(max = 500, message = "Interests metadata cannot exceed 500 characters")
    @Column(name = "interests", length = 500)
    private String interests;

    @Size(max = 500, message = "Dietary restrictions metadata cannot exceed 500 characters")
    @Column(name = "dietary_restrictions", length = 500)
    private String dietaryRestrictions;

    @Version
    @Column(name = "version")
    private Long version;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
