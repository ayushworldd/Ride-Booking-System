package com.ridebooking.backend.service;

import com.ridebooking.backend.entity.Driver;
import com.ridebooking.backend.entity.Ride;
import com.ridebooking.backend.repository.DriverRepository;
import com.ridebooking.backend.repository.RideRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RideService {

    @Autowired
    private RideRepository rideRepository;

    @Autowired
    private DriverRepository driverRepository;
    
    @Autowired
    private PricingService pricingService;

    public Ride requestRide(Ride ride) {
        ride.setStatus("SEARCHING");
        Driver driver = findNearestDriver(ride.getPickupLat(), ride.getPickupLng());

        if (driver != null) {
            ride.setDriverId(driver.getId());
            ride.setStatus("ACCEPTED");

            // Calculate precise fare
            double fare = pricingService.calculateFare(ride.getDistance(), false);
            ride.setFare(fare);

            driver.setAvailable(false);
            driverRepository.save(driver);
        } else {
            ride.setStatus("NO_DRIVER_AVAILABLE");
        }

        return rideRepository.save(ride);
    }

    public String completeRide(Long id) {
        Ride ride = rideRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ride not found"));
        ride.setStatus("COMPLETED");

        Driver driver = driverRepository.findById(ride.getDriverId())
                .orElseThrow(() -> new RuntimeException("Driver not found"));
        driver.setAvailable(true);

        driverRepository.save(driver);
        rideRepository.save(ride);

        return "Ride Completed Successfully";
    }

    private Driver findNearestDriver(double pickupLat, double pickupLng) {
        List<Driver> availableDrivers = driverRepository.findByAvailableTrue();
        if (availableDrivers.isEmpty()) return null;

        Driver nearestDriver = null;
        double minDistance = Double.MAX_VALUE;

        for (Driver driver : availableDrivers) {
            // Only calculate if driver coordinates exist, preventing 0,0 default matching
            if (driver.getLatitude() != 0 && driver.getLongitude() != 0) {
                double distance = haversine(pickupLat, pickupLng, driver.getLatitude(), driver.getLongitude());
                if (distance < minDistance) {
                    minDistance = distance;
                    nearestDriver = driver;
                }
            } else {
                // Mock behavior if coordinates are missing: just take the first available
                if (nearestDriver == null) nearestDriver = driver;
            }
        }
        return nearestDriver;
    }

    private double haversine(double lat1, double lon1, double lat2, double lon2) {
        final int R = 6371;
        double latDistance = Math.toRadians(lat2 - lat1);
        double lonDistance = Math.toRadians(lon2 - lon1);
        double a = Math.sin(latDistance / 2) * Math.sin(latDistance / 2)
                + Math.cos(Math.toRadians(lat1)) * Math.cos(Math.toRadians(lat2))
                * Math.sin(lonDistance / 2) * Math.sin(lonDistance / 2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c; 
    }
}