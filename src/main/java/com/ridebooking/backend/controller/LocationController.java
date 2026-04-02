package com.ridebooking.backend.controller;

import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
public class LocationController {

    // You can also handle incoming messages here if necessary.
    // For now we rely on the SimulationService to broadcast messages.
}
