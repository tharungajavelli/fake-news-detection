package com.fakenews.dto;

public class ReportRequest {
    private Long newsId;
    private String reason;

    public Long getNewsId() { return newsId; }
    public void setNewsId(Long newsId) { this.newsId = newsId; }
    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }
}
