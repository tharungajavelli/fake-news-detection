package com.fakenews.repository;

import com.fakenews.model.News;
import com.fakenews.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NewsRepository extends JpaRepository<News, Long> {
    List<News> findBySubmittedBy(User user);
    long countByPrediction(String prediction);
}
