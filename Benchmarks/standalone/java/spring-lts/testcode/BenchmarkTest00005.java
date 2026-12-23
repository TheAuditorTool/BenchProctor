// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import java.io.*;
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
@RequestMapping("/trips")
@Validated
public class BenchmarkTest00005 {
    private static class ChronicleCard {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public ChronicleCard() {}
        public ChronicleCard(String payload) { this.payload = payload; }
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

    @PostMapping(value = "/price", name = "trips.price")
    public void priceTrips(@Valid @RequestBody ChronicleCard req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Footnote"), "Overview");
        String page = sideRequested;
        if (!page.isEmpty() && "=+-@\t\r".indexOf(page.charAt(0)) >= 0) { page = "'" + page; }
        page = "\"" + page.replace("\"", "\"\"") + "\"";
        response.setHeader("X-Footnote-Length", String.valueOf(page.length()));
        String fragmentUnit = req.payload;
        new org.yaml.snakeyaml.Yaml().dump(fragmentUnit);
        com.fasterxml.jackson.databind.JsonNode posting = new com.fasterxml.jackson.databind.ObjectMapper().readTree(fragmentUnit);
        String data = posting.path("value").asText();
        String chunk = data.matches("^(public|internal|confidential|restricted)$") ? data : "public";
        response.setContentType("text/csv");
        response.setHeader("Content-Disposition", "attachment; filename=\"export.csv\"");
        response.getWriter().print(chunk + ",data\n");
    }
}
