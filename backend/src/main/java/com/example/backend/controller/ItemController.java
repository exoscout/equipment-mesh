package com.example.backend.controller;

import com.example.backend.model.Item;
import com.example.backend.repository.ItemRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/items")
@CrossOrigin(origins = "*")
public class ItemController {

    @Autowired
    private ItemRepository itemRepository;

    @GetMapping("/catalog")
    public List<Item> getCatalogItems() {
        // Return all public and available items
        return itemRepository.findByIsPublicTrueAndStatus("Available");
    }

    @GetMapping("/user/{userId}")
    public List<Item> getUserInventory(@PathVariable Long userId) {
        return itemRepository.findByOwnerId(userId);
    }

    @PostMapping
    public Item addItem(@RequestBody Item item) {
        item.setStatus("Available");
        return itemRepository.save(item);
    }
}
