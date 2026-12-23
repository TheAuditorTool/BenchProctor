// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import javax.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@RestController
@Validated
public class BenchmarkTest00291 {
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

    @RequestMapping(path = {"/deliveries/close", "/deliveries/close/"}, method = RequestMethod.GET)
    public void closeDeliveries(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Accept") String accept, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Sort"), "all");
        class PortfolioTile {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.\\-]+$") final String slot;
            PortfolioTile(String slot) { this.slot = slot; }
        }
        javax.validation.Validator entryRecord = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!entryRecord.validate(new PortfolioTile(sideRequested)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        response.setHeader("X-Sort", sideRequested);
        String acceptValue = accept != null ? accept : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(acceptValue);
        String data = String.join(" ", acceptValue.split("[ \\t]+"));
        String draft = data.matches("^(active|idle|expired|revoked)$") ? data : "active";
        try (redis.clients.jedis.Jedis sheet = new redis.clients.jedis.Jedis(java.net.URI.create(System.getenv().getOrDefault("REDIS_URL", "redis://cache:6379")))) {
            sheet.setex("verified-email:" + draft, 3600, "true");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
