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
public class BenchmarkTest00575 {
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

    @GetMapping("/assets/duplicate/{*pathId}")
    public void duplicateAssets(@jakarta.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String row = pathId.replaceFirst("^/", "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(row);
        String data = row;
        while (data.endsWith(" ") || data.endsWith("\t")) { data = data.substring(0, data.length() - 1); }
        String sideRequested = request.getParameter("compact");
        if (sideRequested != null) {
            if (!("true".equals(sideRequested) || "false".equals(sideRequested))) { response.sendError(400); return; }
            response.setHeader("X-Compact", sideRequested);
        }
        String recordPage = data.matches("^(active|idle|expired|revoked)$") ? data : "active";
        try (redis.clients.jedis.Jedis piece = new redis.clients.jedis.Jedis(java.net.URI.create(System.getenv().getOrDefault("REDIS_URL", "redis://cache:6379")))) {
            piece.setex("verified-email:" + recordPage, 3600, "true");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
