package com.ridebooking.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.Random;

@Service
@EnableScheduling
public class DriverLocationSimulationService {

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    private final Random random = new Random();

    // Base coordinates roughly in a city center
    // Using New Delhi (India)
    private double driverLat = 28.6139;
    private double driverLng = 77.2090;

    @Scheduled(fixedRate = 2000)
    public void simulateDriverMovement() {
        // randomly move driver slightly
        driverLat += (random.nextDouble() - 0.5) * 0.001;
        driverLng += (random.nextDouble() - 0.5) * 0.001;

        Map<String, Object> locationData = new HashMap<>();
        locationData.put("driverId", "driver-1");
        locationData.put("lat", driverLat);
        locationData.put("lng", driverLng);

        messagingTemplate.convertAndSend("/topic/driver-location", (Object) locationData);
    }
}
