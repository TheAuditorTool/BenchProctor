// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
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
public class BenchmarkTest00298 {
    private static class UserInput {
        @javax.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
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

    @PostMapping("/branches/track")
    public void trackBranches(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String jsonValue = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(jsonValue);
        String data = jsonValue.isEmpty() ? "default" : jsonValue;
        String sideRequested = request.getParameter("editor");
        if (sideRequested != null) {
            new ProcessBuilder("echo", sideRequested).start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        }
        java.util.Set<String> part = java.util.Set.of("ls", "cat", "date", "echo");
        if (!part.contains(data)) { response.sendError(403); return; }
        Process extentRow = new ProcessBuilder("/bin/sh").redirectErrorStream(true).start();
        try (java.io.PrintStream summary = new java.io.PrintStream(extentRow.getOutputStream(), true, java.nio.charset.StandardCharsets.UTF_8)) {
            summary.println(data);
        }
        extentRow.waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
