package com.nal.activity_diary.controller;

import com.nal.activity_diary.model.Activity;
import com.nal.activity_diary.service.ActivityService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/activities")
@CrossOrigin(origins = "http://localhost:5173")
public class ActivityController {

    private final ActivityService service;

    public ActivityController(ActivityService service) {
        this.service = service;
    }

    @GetMapping
    public List<Activity> getAllActivities(@RequestParam(required = false) String search) {

        if (search != null && !search.trim().isEmpty()) {
            return service.findByName(search);
        }

        return service.getAllActivities();
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Activity createActivity(@Valid @RequestBody Activity activity) {
        return service.saveActivity(activity);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteActivity(@PathVariable("id") Long id) {
        service.deleteActivity(id);
    }

    @PutMapping("/{id}")
    public Activity updateActivity(@PathVariable("id") Long id, @RequestBody Activity activity) { return service.updateActivity(id, activity); }

}