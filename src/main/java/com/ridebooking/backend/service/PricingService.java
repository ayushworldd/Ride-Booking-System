package com.ridebooking.backend.service;

import org.springframework.stereotype.Service;

@Service
public class PricingService {

    private final double BASE_FARE = 50.0; // INR
    private final double PER_KM_RATE = 15.0; // INR

    public double calculateFare(double distanceKm, boolean isPeakHour) {
        double surgeMultiplier = isPeakHour ? 1.5 : 1.0;
        double fare = BASE_FARE + (distanceKm * PER_KM_RATE);
        return Math.round((fare * surgeMultiplier) * 100.0) / 100.0;
    }
}
