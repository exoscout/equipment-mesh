package com.example.backend.repository;

import com.example.backend.model.Transfer;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TransferRepository extends JpaRepository<Transfer, Long> {
    Optional<Transfer> findByTransferId(String transferId);
    List<Transfer> findByOwnerIdAndStatus(Long ownerId, String status);
    List<Transfer> findByBorrowerIdAndStatus(Long borrowerId, String status);
}
