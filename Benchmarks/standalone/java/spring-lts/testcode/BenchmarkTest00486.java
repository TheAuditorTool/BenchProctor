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
public class BenchmarkTest00486 {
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

    @GetMapping("/payments/reschedule")
    public void reschedulePayments(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("region"), "all");
        record AlbumGroup(@jakarta.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9_.%]+$") String tile) {}
        jakarta.validation.Validator sentenceField = jakarta.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!sentenceField.validate(new AlbumGroup(sideRequested)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        response.setHeader("X-Region", sideRequested);
        String authHeader = authorization != null ? authorization : "";
        String data;
        try { data = new String(java.util.Base64.getDecoder().decode(authHeader), java.nio.charset.StandardCharsets.UTF_8); }
        catch (IllegalArgumentException loadFault) { data = authHeader; }
        java.util.Set<String> portion = java.util.Set.of("ls", "cat", "date", "echo");
        if (!portion.contains(data)) { response.sendError(403); return; }
        Process column = new ProcessBuilder("/bin/sh").redirectErrorStream(true).start();
        try (java.io.PrintStream subject = new java.io.PrintStream(column.getOutputStream(), true, java.nio.charset.StandardCharsets.UTF_8)) {
            subject.println(data);
        }
        column.waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
