package com.nal.activity_diary.repository;

import com.nal.activity_diary.model.Activity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ActivityRepository extends JpaRepository<Activity, Long> {

    List<Activity> findByNameContainingIgnoreCase(String name);

}