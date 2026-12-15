package com.nea.candid.services;

import com.nea.candid.data.dbEnties.UsersTableEntity;
import com.nea.candid.services.database.UsersDbService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PhotographerRecommendationService {

    private final LocationService locationService;
    private final UsersDbService usersDbService;

    public PhotographerRecommendationService(LocationService locationService, UsersDbService usersDbService) {
        this.locationService = locationService;
        this.usersDbService = usersDbService;
    }

//    public List<UsersTableEntity> getPhotographers(long profileId, float radius, String category, float minPrice, float maxPrice){
//
//        List<Long> validPhotographers = locationService.calculateDistanceBounds(profileId, radius);
//        List<UsersTableEntity> photographers = usersDbService.getFeedPhotographers(category, minPrice, maxPrice, validPhotographers);
//
//
//
//
//    }

}
