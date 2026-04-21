package com.example.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "items")
public class Item {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String category;
    
    @ManyToOne
    @JoinColumn(name = "owner_id")
    private User owner;

    private String status; // "Available", "Lent Out"
    private Boolean isPublic;
    private Integer trustRequired; // 1-5 stars
    private String priceType; // "Free", "Paid"
    private Double priceRate;

    public Item() {}

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getCategory() { return category; }
    public void setCategory(String category) { this.category = category; }
    public User getOwner() { return owner; }
    public void setOwner(User owner) { this.owner = owner; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public Boolean getIsPublic() { return isPublic; }
    public void setIsPublic(Boolean isPublic) { this.isPublic = isPublic; }
    public Integer getTrustRequired() { return trustRequired; }
    public void setTrustRequired(Integer trustRequired) { this.trustRequired = trustRequired; }
    public String getPriceType() { return priceType; }
    public void setPriceType(String priceType) { this.priceType = priceType; }
    public Double getPriceRate() { return priceRate; }
    public void setPriceRate(Double priceRate) { this.priceRate = priceRate; }
}
