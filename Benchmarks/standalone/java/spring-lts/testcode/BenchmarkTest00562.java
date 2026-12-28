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
@RequestMapping("/rentals")
@Validated
public class BenchmarkTest00562 {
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

    private static String adaptBlock(String v) { return v.strip(); }

    @PostMapping(value = "/activate", name = "rentals.activate", consumes = "text/plain")
    public void activateRentals(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String card = rawBody != null ? rawBody : "";
        String data = adaptBlock(card);
        record ScrollTile(@jakarta.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.\\-]+$") String value) {}
        jakarta.validation.Validator pieceColumn = jakarta.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!pieceColumn.validate(new ScrollTile(data)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        java.util.Map<String, Object> draftExtent = (java.util.Map<String, Object>) request.getSession().getAttribute("profile");
        if (draftExtent == null) {
            draftExtent = new java.util.concurrent.ConcurrentHashMap<>();
            request.getSession().setAttribute("profile", draftExtent);
        }
        draftExtent.putAll(java.util.Map.of("displayName", data));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
