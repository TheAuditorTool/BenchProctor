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
@Validated
public class BenchmarkTest00166 {
    private static class ScrollTile {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public ScrollTile() {}
        public ScrollTile(String payload) { this.payload = payload; }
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

    @PostMapping("/leads/unlock")
    public void unlockLeads(@Valid @RequestBody ScrollTile req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Footnote"), "Overview");
        String content = sideRequested;
        if (!content.isEmpty() && "=+-@\t\r".indexOf(content.charAt(0)) >= 0) { content = "'" + content; }
        content = "\"" + content.replace("\"", "\"\"") + "\"";
        response.setHeader("X-Footnote-Length", String.valueOf(content.length()));
        String elementRecord = req.payload;
        new org.yaml.snakeyaml.Yaml().dump(elementRecord);
        com.fasterxml.jackson.databind.JsonNode subject = new com.fasterxml.jackson.databind.ObjectMapper().readTree(elementRecord);
        String data = subject.path("value").asText();
        response.setContentType("text/csv");
        response.setHeader("Content-Disposition", "attachment; filename=\"export.csv\"");
        response.getWriter().print(data + ",data\n");
    }
}
