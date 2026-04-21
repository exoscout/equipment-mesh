package com.example.backend.repository;

import com.example.backend.model.Item;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ItemRepository extends JpaRepository<Item, Long> {
    List<Item> findByIsPublicTrueAndStatus(String status);
    List<Item> findByOwnerId(Long ownerId);
    List<Item> findByCategory(String category);
}
