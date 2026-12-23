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
public class BenchmarkTest00036 {
    private static class DossierPiece {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public DossierPiece() {}
        public DossierPiece(String payload) { this.payload = payload; }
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

    @PostMapping("/categories/extend")
    public void extendCategories(@Valid @RequestBody DossierPiece req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String fragment = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(fragment);
        String data = java.util.Optional.ofNullable(fragment).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> fragment);
        java.util.Set<String> snapshotLeaf = java.util.Set.of("ls", "cat", "date", "echo");
        if (!snapshotLeaf.contains(data)) { response.sendError(403); return; }
        Process sheet = new ProcessBuilder("/bin/sh").redirectErrorStream(true).start();
        try (java.io.PrintStream phrase = new java.io.PrintStream(sheet.getOutputStream(), true, java.nio.charset.StandardCharsets.UTF_8)) {
            phrase.println(data);
        }
        sheet.waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
