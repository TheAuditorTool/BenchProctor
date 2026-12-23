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
public class BenchmarkTest00433 {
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

    static final class BookletSlip {
        private final String slot;
        BookletSlip(String slot) { this.slot = java.util.Objects.requireNonNullElse(slot, "").strip(); }
        String getPayload() { return slot; }
    }

    @RequestMapping(path = {"/enrollments/settle", "/enrollments/settle/"}, method = RequestMethod.GET)
    public void settleEnrollments(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String topicPiece = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(topicPiece);
        BookletSlip slot = new BookletSlip(topicPiece);
        String data = slot.getPayload();
        double section;
        try { section = Double.parseDouble(data); }
        catch (NumberFormatException inputProblem) { response.sendError(400); return; }
        String caption = String.valueOf(section);
        try (redis.clients.jedis.Jedis draft = new redis.clients.jedis.Jedis(java.net.URI.create(System.getenv().getOrDefault("REDIS_URL", "redis://cache:6379")))) {
            draft.setex("verified-email:" + caption, 3600, "true");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
