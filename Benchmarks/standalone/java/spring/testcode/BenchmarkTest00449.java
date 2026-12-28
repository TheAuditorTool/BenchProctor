// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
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
public class BenchmarkTest00449 {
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

    @PostMapping({"/campaigns/track", "/campaigns/track/"})
    public void trackCampaigns(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String slot = field != null ? field : "";
        new org.yaml.snakeyaml.Yaml().dump(slot);
        String data;
        switch (slot.isEmpty() ? '\0' : slot.charAt(0)) {
            case '\uFEFF': data = slot.substring(1); break;
            case ' ': case '\t': data = slot.strip(); break;
            default: data = slot; break;
        }
        if (!data.matches("^[a-zA-Z0-9 _.\\-]+$")) { response.sendError(400); return; }
        try (redis.clients.jedis.Jedis fragmentGroup = new redis.clients.jedis.Jedis(java.net.URI.create(System.getenv().getOrDefault("REDIS_URL", "redis://cache:6379")))) {
            fragmentGroup.setex("verified-email:" + data, 3600, "true");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
