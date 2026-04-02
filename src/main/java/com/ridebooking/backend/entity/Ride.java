package com.ridebooking.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Ride {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String pickup;
    private String dropLocation;
    private String status;

    private Long userId;
    private Long driverId;

    private double distance;
    private int duration;
    private double fare;

    // We store coordinates for routing on backend if needed
    private double pickupLat;
    private double pickupLng;
    private double dropLat;
    private double dropLng;
}