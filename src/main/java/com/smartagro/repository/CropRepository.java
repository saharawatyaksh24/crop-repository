package com.smartagro.repository;

import com.smartagro.entity.Crop;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CropRepository extends JpaRepository<Crop, Long> {
    List<Crop> findBySoilTypeIgnoreCaseAndLocationContainingIgnoreCaseAndSeasonIgnoreCase(String soilType,
            String location, String season);

    List<Crop> findBySoilTypeIgnoreCaseAndSeasonIgnoreCase(String soilType, String season);
}
