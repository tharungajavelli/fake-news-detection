package com.fakenews.config;

import com.fakenews.model.News;
import com.fakenews.model.User;
import com.fakenews.repository.NewsRepository;
import com.fakenews.repository.UserRepository;
import com.fakenews.service.AuthService;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDateTime;

@Configuration
public class SampleDataLoader {

    @Bean
    public CommandLineRunner loadSampleData(AuthService authService, UserRepository userRepository, NewsRepository newsRepository) {
        return args -> {
            if (userRepository.count() == 0) {
                // User 1
                User user1 = new User();
                user1.setEmail("admin@test.com");
                user1.setPassword("password123");
                user1.setRole("ROLE_ADMIN");
                authService.registerUser(user1);

                // User 2
                User user2 = new User();
                user2.setEmail("user@test.com");
                user2.setPassword("password123");
                user2.setRole("ROLE_USER");
                authService.registerUser(user2);

                User savedUser2 = userRepository.findByEmail("user@test.com").get();

                // Fake News 1
                News news1 = new News();
                news1.setTitle("Elon Musk buys the Moon for $5 Trillion");
                news1.setContent("In a historic move, Elon Musk has purchased the moon.");
                news1.setPrediction("Fake");
                news1.setConfidenceScore(0.95);
                news1.setSubmittedBy(savedUser2);
                news1.setAnalyzedAt(LocalDateTime.now().minusDays(1));
                newsRepository.save(news1);

                // Real News 1
                News news2 = new News();
                news2.setTitle("Scientists discover new species of frog in Amazon");
                news2.setContent("Researchers have found a tiny translucent frog in the Amazon rainforest.");
                news2.setPrediction("Real");
                news2.setConfidenceScore(0.88);
                news2.setSubmittedBy(savedUser2);
                news2.setAnalyzedAt(LocalDateTime.now().minusHours(5));
                newsRepository.save(news2);
            }
        };
    }
}
