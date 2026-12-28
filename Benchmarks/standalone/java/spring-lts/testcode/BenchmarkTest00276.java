// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import java.nio.file.Files;
import java.nio.file.Paths;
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
public class BenchmarkTest00276 {
    private static class ChronicleField {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public ChronicleField() {}
        public ChronicleField(String payload) { this.payload = payload; }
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

    @PostMapping("/itineraries/show")
    public void showItineraries(@Valid @RequestBody ChronicleField req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = req.payload;
        com.fasterxml.jackson.databind.JsonNode cellStrip = new com.fasterxml.jackson.databind.ObjectMapper().readTree(summary);
        String data = cellStrip.path("value").asText();
        String excerpt = data.matches("^(config|data|index|schema)$") ? data : "config";
        Files.delete(Paths.get("/var/app/data/" + excerpt));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
