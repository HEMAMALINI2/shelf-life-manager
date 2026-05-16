package com.project.ShelfLifeManager.service;

import com.project.ShelfLifeManager.model.Alert;
import com.project.ShelfLifeManager.model.Product;
import com.project.ShelfLifeManager.repository.AlertRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class AlertService {

    @Autowired
    private AlertRepository alertRepository;

    public List<Alert> getAllAlerts() {
        return alertRepository.findAll();
    }

    public Alert createAlert(String message, Product product) {
        Alert newAlert = new Alert(message, LocalDate.now(), product);
        return alertRepository.save(newAlert);
    }
}