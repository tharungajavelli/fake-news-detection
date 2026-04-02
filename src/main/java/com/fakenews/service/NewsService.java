package com.fakenews.service;

import com.fakenews.dto.ReportRequest;
import com.fakenews.model.News;
import com.fakenews.model.User;
import com.fakenews.repository.NewsRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class NewsService {

    private final NewsRepository newsRepository;
    private final FactCheckService factCheckService;

    public NewsService(NewsRepository newsRepository, FactCheckService factCheckService) {
        this.newsRepository = newsRepository;
        this.factCheckService = factCheckService;
    }

    public News createNews(News news) {
        FactCheckService.FactCheckResult result = factCheckService.checkFacts(news.getTitle());
        news.setPrediction(result.getPrediction());
        news.setConfidenceScore(result.getConfidenceScore());
        return newsRepository.save(news);
    }

    public List<News> getNewsByUser(User user) {
        return newsRepository.findBySubmittedBy(user);
    }

    public void reportNews(Long id, ReportRequest request) {
        Optional<News> newsOpt = newsRepository.findById(id);
        if (newsOpt.isPresent()) {
            // Implementation: save the report in DB or take action
            // For now, simple logging/update as we lack specific Report entity details
            System.out.println("News ID " + id + " reported for reason: " + request.getReason());
        } else {
            throw new RuntimeException("News not found");
        }
    }
}
