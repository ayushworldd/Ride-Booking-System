package com.ridebooking.backend.controller;

import com.ridebooking.backend.entity.Driver;
import com.ridebooking.backend.repository.DriverRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/driver")
@CrossOrigin("*")
public class DriverController {

    @Autowired
    private DriverRepository driverRepository;

    @PostMapping("/add")
    public Driver addDriver(@RequestBody Driver driver) {
        driver.setAvailable(true);
        return driverRepository.save(driver);
    }

    @GetMapping("/{id}")
    public Driver getDriver(@PathVariable Long id) {
        return driverRepository.findById(id).orElse(null);
    }
}}