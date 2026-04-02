package com.ridebooking.backend.controller;

import com.ridebooking.backend.entity.Ride;
import com.ridebooking.backend.repository.RideRepository;
import com.ridebooking.backend.service.RideService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/ride")
@CrossOrigin("*")
public class RideController {

    @Autowired
    private RideService rideService;

    @Autowired
    private RideRepository rideRepository;

    @PostMapping("/request")
    public Ride requestRide(@RequestBody Ride ride) {
        return rideService.requestRide(ride);
    }

    @PutMapping("/complete/{id}")
    public String completeRide(@PathVariable Long id) {
        return rideService.completeRide(id);
    }

    @GetMapping("/history/{userId}")
    public List<Ride> getRideHistory(@PathVariable Long userId) {
        return rideRepository.findByUserId(userId);
    }
}