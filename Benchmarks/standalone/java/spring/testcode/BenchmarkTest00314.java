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
public class BenchmarkTest00314 {
    private static class TabletLine {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public TabletLine() {}
        public TabletLine(String payload) { this.payload = payload; }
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

    @PostMapping({"/memberships/batch", "/memberships/batch/"})
    public void batchMemberships(@Valid @RequestBody TabletLine req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(phrase);
        String data = java.util.Optional.ofNullable(phrase).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> phrase);
        if (!data.matches("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$")) { response.sendError(400); return; }
        Process titleColumn = new ProcessBuilder("/bin/sh").redirectErrorStream(true).start();
        try (java.io.PrintStream detail = new java.io.PrintStream(titleColumn.getOutputStream(), true, java.nio.charset.StandardCharsets.UTF_8)) {
            detail.println("getent passwd -- " + data);
        }
        titleColumn.waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
