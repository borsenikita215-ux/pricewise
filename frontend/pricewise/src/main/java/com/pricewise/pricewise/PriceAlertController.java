package com.pricewise.pricewise;

import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/alerts")
@CrossOrigin(origins = "http://127.0.0.1:5500")
public class PriceAlertController {

    private final PriceAlertRepository alertRepository;

    public PriceAlertController(PriceAlertRepository alertRepository) {
        this.alertRepository = alertRepository;
    }

    @PostMapping
    public PriceAlert setAlert(@RequestBody PriceAlert alert) {
        return alertRepository.save(alert);
    }

    @GetMapping
    public List<PriceAlert> getAlerts() {
        return alertRepository.findAll();
    }
}
