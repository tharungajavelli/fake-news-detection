# Completing the Fake News Detection System

The project has a working Java backend (Spring Boot 3.4 + JWT + H2) and 6 Thymeleaf templates with a dark glassmorphism CSS theme. The goal is to **polish the frontend to production quality** and **fix backend integration issues** so the app runs end-to-end.

## Proposed Changes

### Phase 1: Frontend — Landing Page & Template Enhancements

---

#### [NEW] [index.html](file:///c:/THARUN/fakenews/fake-news-detection-system/src/main/resources/templates/index.html)
- Stunning hero section with animated gradient background, headline, and CTA buttons
- Features grid showcasing AI analysis, real-time detection, and admin dashboard
- How-it-works section with 3-step flow
- Footer with project links

---

#### [MODIFY] [login.html](file:///c:/THARUN/fakenews/fake-news-detection-system/src/main/resources/templates/login.html)
- Add password visibility toggle icon
- Add branded logo/icon above the form
- Improve error animation

#### [MODIFY] [register.html](file:///c:/THARUN/fakenews/fake-news-detection-system/src/main/resources/templates/register.html)
- Add password strength meter bar
- Visual feedback on matching passwords

#### [MODIFY] [dashboard.html](file:///c:/THARUN/fakenews/fake-news-detection-system/src/main/resources/templates/dashboard.html)
- Add animated counter for stat cards
- Better empty state with illustration
- Fix stats computation (currently hardcoded for "Real News" count)

#### [MODIFY] [submit-news.html](file:///c:/THARUN/fakenews/fake-news-detection-system/src/main/resources/templates/submit-news.html)
- Add character count under textarea
- Add a pulsing AI brain animation during analysis
- Add JWT token to fetch header (currently missing, causes 401)

#### [MODIFY] [result.html](file:///c:/THARUN/fakenews/fake-news-detection-system/src/main/resources/templates/result.html)
- Add animated circular gauge for confidence score
- Add report button to flag incorrect predictions

#### [MODIFY] [profile.html](file:///c:/THARUN/fakenews/fake-news-detection-system/src/main/resources/templates/profile.html)
- Add user info card (email, joined date)
- Add SVG donut chart for analysis breakdown

#### [MODIFY] [admin-dashboard.html](file:///c:/THARUN/fakenews/fake-news-detection-system/src/main/resources/templates/admin-dashboard.html)
- Add search/filter inputs for users and news tables
- Add confirmation modal instead of `confirm()` dialog
- Add animated stat counters

---

#### [MODIFY] [style.css](file:///c:/THARUN/fakenews/fake-news-detection-system/src/main/resources/static/css/style.css)
- Add hero section styles, feature grid, how-it-works, footer
- Add circular gauge component, donut chart, modal overlay
- Add password strength bar, character counter, toggle icon
- Add animated counter transition, search filter styling

#### [NEW] [app.js](file:///c:/THARUN/fakenews/fake-news-detection-system/src/main/resources/static/js/app.js)
- JWT cookie reader utility for `fetch()` headers
- Toast notification system
- Animated number counter function
- Password visibility toggle function
- Shared navbar active-link highlighter

---

### Phase 2: Backend Integration Fixes

---

#### [MODIFY] [SecurityConfig.java](file:///c:/THARUN/fakenews/fake-news-detection-system/src/main/java/com/fakenews/security/SecurityConfig.java)
- Permit root `/` path, `/favicon.ico`, and `/js/**` as public resources

#### [NEW] [PageController.java](file:///c:/THARUN/fakenews/fake-news-detection-system/src/main/java/com/fakenews/controller/PageController.java)
- `GET /` → serves `index.html` landing page

#### [NEW] [GlobalExceptionHandler.java](file:///c:/THARUN/fakenews/fake-news-detection-system/src/main/java/com/fakenews/exception/GlobalExceptionHandler.java)
- `@ControllerAdvice` with handlers for validation errors, runtime exceptions, 404

#### [MODIFY] [User.java](file:///c:/THARUN/fakenews/fake-news-detection-system/src/main/java/com/fakenews/model/User.java)
- Add `@JsonIgnore` on password field to prevent leaking in API responses

#### [MODIFY] [News.java](file:///c:/THARUN/fakenews/fake-news-detection-system/src/main/java/com/fakenews/model/News.java)
- Add `@JsonIgnoreProperties({"hibernateLazyInitializer"})` to fix serialization

#### [NEW] [ReportRequest.java](file:///c:/THARUN/fakenews/fake-news-detection-system/src/main/java/com/fakenews/dto/ReportRequest.java)
- DTO for user report submissions (newsId + reason)

#### [MODIFY] [NewsController.java](file:///c:/THARUN/fakenews/fake-news-detection-system/src/main/java/com/fakenews/controller/NewsController.java)
- Add `POST /api/news/{id}/report` endpoint for user-submitted reports

#### [MODIFY] [NewsService.java](file:///c:/THARUN/fakenews/fake-news-detection-system/src/main/java/com/fakenews/service/NewsService.java)
- Add `reportNews()` method to create/save reports

#### [MODIFY] [WebConfig.java](file:///c:/THARUN/fakenews/fake-news-detection-system/src/main/java/com/fakenews/config/WebConfig.java)
- Add request timeout to RestTemplate (5s connect, 10s read)

---

## Verification Plan

### Automated Tests
1. **Maven build check**: `mvnw.cmd clean compile -f c:\THARUN\fakenews\fake-news-detection-system\pom.xml` — must compile with 0 errors
2. **Application startup**: `mvnw.cmd spring-boot:run` — must start on port 8080 with H2

### Manual Verification (Browser)
1. Open `http://localhost:8080/` → should show landing page with hero section
2. Click "Get Started" → should navigate to `/register`
3. Register a new user → should redirect to `/login?registered`
4. Login with new user → should redirect to `/dashboard`
5. Navigate to "Analyze News" → submit a news article → should show result page
6. Navigate to "Profile" → should show stats with donut chart
7. Login as admin ([admin](file:///c:/THARUN/fakenews/fake-news-detection-system/src/main/java/com/fakenews/controller/AdminController.java#26-40)/`admin123`) → should show admin dashboard with stats
8. Test delete user/news from admin panel → confirmation modal should appear
