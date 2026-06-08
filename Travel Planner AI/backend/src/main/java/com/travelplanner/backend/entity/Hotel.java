package com.travelplanner.backend.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(
    name = "hotels",
    indexes = {
        @Index(name = "idx_hotels_city", columnList = "city"),
        @Index(name = "idx_hotels_price", columnList = "price_per_night")
    }
)
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Hotel {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "id", updatable = false, nullable = false)
    private UUID id;

    @NotBlank(message = "Hotel name is required")
    @Column(name = "hotel_name", nullable = false, length = 150)
    private String hotelName;

    @NotBlank(message = "City is required")
    @Column(name = "city", nullable = false, length = 100)
    private String city;

    @DecimalMin(value = "0.00", message = "Rating must be positive")
    @DecimalMax(value = "5.00", message = "Rating cannot exceed 5.0")
    @Column(name = "rating", precision = 3, scale = 2)
    private BigDecimal rating;

    @NotNull(message = "Price per night is required")
    @DecimalMin(value = "0.00", message = "Price per night must be positive")
    @Column(name = "price_per_night", nullable = false, precision = 10, scale = 2)
    private BigDecimal pricePerNight;

    @NotNull(message = "Available rooms count is required")
    @Min(value = 0, message = "Available rooms cannot be negative")
    @Column(name = "available_rooms", nullable = false)
    private Integer availableRooms;

    @CreationTimestamp
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @UpdateTimestamp
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
}
