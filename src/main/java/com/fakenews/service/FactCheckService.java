package com.fakenews.service;

import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;

@Service
public class FactCheckService {

    private final RestTemplate restTemplate;

    public FactCheckService() {
        this.restTemplate = new RestTemplate();
    }

    public FactCheckResult checkFacts(String textToCheck) {
        try {
            // Keep it simple: use the text as a search query
            String encodedQuery = URLEncoder.encode(textToCheck, StandardCharsets.UTF_8.toString());
            // Wikipedia Action API to search
            String url = "https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=" + encodedQuery + "&utf8=&format=json";

            JsonNode response = restTemplate.getForObject(url, JsonNode.class);

            if (response != null && response.has("query") && response.get("query").has("search")) {
                JsonNode searchResults = response.get("query").get("search");
                
                if (searchResults.size() > 0) {
                    // Found factual references
                    // In a real sophisticated system we would parse the extract and run NLP.
                    // For this basic real facts check, finding strong related Wikipedia articles 
                    // constitutes a higher confidence that the event is real.
                    return new FactCheckResult("Real", 0.75 + (Math.min(searchResults.size(), 10) * 0.02));
                }
            }
        } catch (Exception e) {
            System.err.println("Error calling Wikipedia API: " + e.getMessage());
        }

        // If no results or error occurs, default to low confidence or fake
        return new FactCheckResult("Fake", 0.40);
    }

    public static class FactCheckResult {
        private String prediction;
        private Double confidenceScore;

        public FactCheckResult(String prediction, Double confidenceScore) {
            this.prediction = prediction;
            this.confidenceScore = confidenceScore;
        }

        public String getPrediction() {
            return prediction;
        }

        public Double getConfidenceScore() {
            return confidenceScore;
        }
    }
}
