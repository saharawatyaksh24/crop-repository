package com.smartagro.entity;

//represents the Crop entity that will be stored in the database. It includes fields for soil type, location, season, recommended crop, and a description. The class is annotated with @Entity to indicate that it is a JPA entity, and it uses @Id and @GeneratedValue to specify the primary key and its generation strategy. Getters and setters are provided for all fields to allow for easy access and modification of the data.
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Crop {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String soilType;
    private String location;
    private String season;
    private String recommendedCrop;
    private String description;

    // Constructors
    public Crop() {
    }

    public Crop(String soilType, String location, String season, String recommendedCrop, String description) {
        this.soilType = soilType;
        this.location = location;
        this.season = season;
        this.recommendedCrop = recommendedCrop;
        this.description = description;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getSoilType() {
        return soilType;
    }

    public void setSoilType(String soilType) {
        this.soilType = soilType;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getSeason() {
        return season;
    }

    public void setSeason(String season) {
        this.season = season;
    }

    public String getRecommendedCrop() {
        return recommendedCrop;
    }

    public void setRecommendedCrop(String recommendedCrop) {
        this.recommendedCrop = recommendedCrop;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
