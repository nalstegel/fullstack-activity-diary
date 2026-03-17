package com.nal.activity_diary.service;

import com.nal.activity_diary.model.Activity;
import com.nal.activity_diary.repository.ActivityRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ActivityService {

    private final ActivityRepository repository;

    public ActivityService(ActivityRepository repository) {
        this.repository = repository;
    }

    public List<Activity> getAllActivities() {
        return repository.findAll();
    }

    public Activity saveActivity(Activity activity) {
        return repository.save(activity);
    }

    public void deleteActivity(Long id) {
        repository.deleteById(id);
    }

    public List<Activity> findByName(String search) { return repository.findByNameContainingIgnoreCase(search); }

    public Activity updateActivity(Long id, Activity updatedActivity) {
        Activity currentActivity = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Aktivnost z ID " + id + " ne obstaja!"));

        currentActivity.setName(updatedActivity.getName());
        currentActivity.setDescription(updatedActivity.getDescription());
        currentActivity.setCategory(updatedActivity.getCategory());
        currentActivity.setDate(updatedActivity.getDate());
        currentActivity.setDuration(updatedActivity.getDuration());

        return saveActivity(currentActivity);
    }
}