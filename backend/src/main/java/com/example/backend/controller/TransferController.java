package com.example.backend.controller;

import com.example.backend.model.Transfer;
import com.example.backend.repository.TransferRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/transfers")
@CrossOrigin(origins = "*")
public class TransferController {

    @Autowired
    private TransferRepository transferRepository;

    @PostMapping("/request")
    public Transfer requestBorrow(@RequestBody Transfer request) {
        request.setTransferId(UUID.randomUUID().toString());
        request.setTimestamp(LocalDateTime.now());
        request.setStatus("pending");
        return transferRepository.save(request);
    }

    @PostMapping("/confirm/{transferId}")
    public Transfer confirmHandshake(@PathVariable String transferId) {
        Transfer transfer = transferRepository.findByTransferId(transferId)
                .orElseThrow(() -> new RuntimeException("Transfer not found"));
        
        transfer.setStatus("active");
        transfer.setTimestamp(LocalDateTime.now());
        return transferRepository.save(transfer);
    }

    @GetMapping("/lent/{userId}")
    public List<Transfer> getLentOut(@PathVariable Long userId) {
        return transferRepository.findByOwnerIdAndStatus(userId, "active");
    }

    @GetMapping("/borrowed/{userId}")
    public List<Transfer> getBorrowed(@PathVariable Long userId) {
        return transferRepository.findByBorrowerIdAndStatus(userId, "active");
    }
}
