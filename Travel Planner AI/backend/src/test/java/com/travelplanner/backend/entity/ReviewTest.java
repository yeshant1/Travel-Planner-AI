package com.travelplanner.backend.entity;

import jakarta.validation.ConstraintViolation;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import jakarta.validation.ValidatorFactory;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.util.Set;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;

class ReviewTest {

    private Validator validator;

    @BeforeEach
    void setUp() {
        try (ValidatorFactory factory = Validation.buildDefaultValidatorFactory()) {
            validator = factory.getValidator();
        }
    }

    @Test
    void whenAllFieldsAreValid_thenNoConstraintViolations() {
        Review review = Review.builder()
                .tripId(UUID.randomUUID())
                .rating(new BigDecimal("4.5"))
                .comments("This was an amazing trip!")
                .build();

        Set<ConstraintViolation<Review>> violations = validator.validate(review);

        assertThat(violations).isEmpty();
    }

    @Test
    void whenTripIdIsNull_thenConstraintViolationOccurs() {
        Review review = Review.builder()
                .tripId(null)
                .rating(new BigDecimal("4.5"))
                .comments("Nice trip.")
                .build();

        Set<ConstraintViolation<Review>> violations = validator.validate(review);

        assertThat(violations).hasSize(1);
        ConstraintViolation<Review> violation = violations.iterator().next();
        assertThat(violation.getPropertyPath().toString()).isEqualTo("tripId");
        assertThat(violation.getMessage()).isEqualTo("Trip ID cannot be null");
    }

    @Test
    void whenRatingIsNull_thenConstraintViolationOccurs() {
        Review review = Review.builder()
                .tripId(UUID.randomUUID())
                .rating(null)
                .comments("Nice trip.")
                .build();

        Set<ConstraintViolation<Review>> violations = validator.validate(review);

        assertThat(violations).hasSize(1);
        ConstraintViolation<Review> violation = violations.iterator().next();
        assertThat(violation.getPropertyPath().toString()).isEqualTo("rating");
        assertThat(violation.getMessage()).isEqualTo("Rating is required");
    }

    @Test
    void whenRatingIsLessThanOne_thenConstraintViolationOccurs() {
        Review review = Review.builder()
                .tripId(UUID.randomUUID())
                .rating(new BigDecimal("0.9"))
                .comments("Terrible trip.")
                .build();

        Set<ConstraintViolation<Review>> violations = validator.validate(review);

        assertThat(violations).hasSize(1);
        ConstraintViolation<Review> violation = violations.iterator().next();
        assertThat(violation.getPropertyPath().toString()).isEqualTo("rating");
        assertThat(violation.getMessage()).isEqualTo("Rating must be at least 1.0");
    }

    @Test
    void whenRatingIsGreaterThanFive_thenConstraintViolationOccurs() {
        Review review = Review.builder()
                .tripId(UUID.randomUUID())
                .rating(new BigDecimal("5.1"))
                .comments("Beyond perfect.")
                .build();

        Set<ConstraintViolation<Review>> violations = validator.validate(review);

        assertThat(violations).hasSize(1);
        ConstraintViolation<Review> violation = violations.iterator().next();
        assertThat(violation.getPropertyPath().toString()).isEqualTo("rating");
        assertThat(violation.getMessage()).isEqualTo("Rating must be at most 5.0");
    }

    @Test
    void whenCommentsAreNull_thenConstraintViolationOccurs() {
        Review review = Review.builder()
                .tripId(UUID.randomUUID())
                .rating(new BigDecimal("4.0"))
                .comments(null)
                .build();

        Set<ConstraintViolation<Review>> violations = validator.validate(review);

        assertThat(violations).hasSize(1);
        ConstraintViolation<Review> violation = violations.iterator().next();
        assertThat(violation.getPropertyPath().toString()).isEqualTo("comments");
        assertThat(violation.getMessage()).isEqualTo("Comments cannot be blank");
    }

    @Test
    void whenCommentsAreBlank_thenConstraintViolationOccurs() {
        Review review = Review.builder()
                .tripId(UUID.randomUUID())
                .rating(new BigDecimal("4.0"))
                .comments("   ")
                .build();

        Set<ConstraintViolation<Review>> violations = validator.validate(review);

        assertThat(violations).hasSize(1);
        ConstraintViolation<Review> violation = violations.iterator().next();
        assertThat(violation.getPropertyPath().toString()).isEqualTo("comments");
        assertThat(violation.getMessage()).isEqualTo("Comments cannot be blank");
    }

    @Test
    void whenCommentsExceedMaxLimit_thenConstraintViolationOccurs() {
        String longComment = "a".repeat(1001);
        Review review = Review.builder()
                .tripId(UUID.randomUUID())
                .rating(new BigDecimal("4.0"))
                .comments(longComment)
                .build();

        Set<ConstraintViolation<Review>> violations = validator.validate(review);

        assertThat(violations).hasSize(1);
        ConstraintViolation<Review> violation = violations.iterator().next();
        assertThat(violation.getPropertyPath().toString()).isEqualTo("comments");
        assertThat(violation.getMessage()).isEqualTo("Comments cannot exceed 1000 characters");
    }
}
