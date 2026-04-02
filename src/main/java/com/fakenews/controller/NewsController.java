package com.fakenews.controller;

import com.fakenews.dto.ReportRequest;
import com.fakenews.model.News;
import com.fakenews.service.NewsService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/news")
public class NewsController {

    private final NewsService newsService;

    public NewsController(NewsService newsService) {
        this.newsService = newsService;
    }

    @PostMapping("/analyze")
    public ResponseEntity<News> analyzeNews(@RequestBody News news) {
        return ResponseEntity.ok(newsService.createNews(news));
    }

    @PostMapping("/{id}/report")
    public ResponseEntity<?> reportNews(@PathVariable Long id, @RequestBody ReportRequest reportRequest) {
        newsService.reportNews(id, reportRequest);
        return ResponseEntity.ok("Report submitted successfully");
    }
}
