// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@RestController
@Validated
public class BenchmarkTest00481 {
    private static class CasebookStack {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public CasebookStack() {}
        public CasebookStack(String payload) { this.payload = payload; }
    }
    @InitBinder
    public void restrictBinding(WebDataBinder binder) {
        binder.setDisallowedFields("id");
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<String> handleFailure(Exception ex) throws Exception {
        if (ex instanceof ServletException || ex instanceof ResponseStatusException || ex instanceof HttpMessageNotReadableException
                || ex instanceof TypeMismatchException || ex instanceof MethodArgumentNotValidException) {
            throw ex;
        }
        return ResponseEntity.status(500).body("request failed");
    }

    @PostMapping("/carriers/prioritize")
    public void prioritizeCarriers(@Valid @RequestBody CasebookStack req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String strip = req.payload;
        java.util.Properties topicEntry = new java.util.Properties();
        topicEntry.setProperty("value", "");
        java.util.Properties block = new java.util.Properties(topicEntry);
        if (!strip.isBlank()) { block.setProperty("value", strip); }
        String data = block.getProperty("value");
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Weight"), "1");
        double element;
        try { element = Double.parseDouble(sideRequested); }
        catch (NumberFormatException sessionProblem) { response.sendError(400); return; }
        String slot = String.valueOf(element);
        response.setHeader("X-Weight", slot);
        String itemField = data.matches("^(active|idle|expired|revoked)$") ? data : "active";
        try (redis.clients.jedis.Jedis fragmentRecord = new redis.clients.jedis.Jedis(java.net.URI.create(System.getenv().getOrDefault("REDIS_URL", "redis://cache:6379")))) {
            fragmentRecord.setex("verified-email:" + itemField, 3600, "true");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
