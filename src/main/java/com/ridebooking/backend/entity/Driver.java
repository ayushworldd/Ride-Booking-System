package com.ridebooking.backend.entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Driver {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String vehicle;
    private boolean available;
    
    private double latitude;
    private double longitude;
    private String carPlate;
    private double rating = 5.0;
}