package com.smartagro.controller;

import com.smartagro.entity.Crop;
import com.smartagro.repository.CropRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController // re js
@RequestMapping("/api") // Base path for all API endpoints
@CrossOrigin(origins = "*") // Allow cross-origin requests from any domain (you can restrict this in
                            // production)
public class ApiController {

    @Autowired // Inject the CropRepository to access the database
    private CropRepository cropRepository;

    // GET operation to fetch all data (or a specific endpoint if needed)
    @GetMapping("/crops")
    public List<Crop> getAllCrops() {
        return cropRepository.findAll();
    }

    // POST operation to fetch specific recommendation based on criteria
    @PostMapping("/recommend")
    public ResponseEntity<?> getRecommendation(@RequestBody Map<String, String> requestData) {
        String soilType = requestData.get("soilType");
        String location = requestData.get("location");
        String season = requestData.get("season");

        if (location == null) {
            location = "";
        }

        List<Crop> recommendations = cropRepository
                .findBySoilTypeIgnoreCaseAndLocationContainingIgnoreCaseAndSeasonIgnoreCase(
                        soilType, location.trim(), season);// fq

        if (recommendations.isEmpty()) {
            recommendations = cropRepository.findBySoilTypeIgnoreCaseAndSeasonIgnoreCase(soilType, season);
        }

        if (recommendations.isEmpty()) {
            return ResponseEntity.ok(Map.of("message",
                    "No specific recommendation found for this combination. Please consult local advisory."));
        }

        return ResponseEntity.ok(recommendations.get(0)); // Return the first matching recommendation
    }
}
