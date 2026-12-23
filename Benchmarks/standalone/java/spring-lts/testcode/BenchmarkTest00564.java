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
public class BenchmarkTest00564 {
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

    @GetMapping("/trainings/close")
    public void closeTrainings(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String field = origin != null ? origin : "";
        String data;
        if (field.length() > 65536) { data = field.substring(0, 65536); }
        else { data = field; }
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("channel"), "all");
        String topicTile = sideRequested.matches("^(public|internal|confidential|restricted)$") ? sideRequested : "public";
        response.setHeader("X-Channel", topicTile);
        String notice = data.matches("^(public|internal|confidential|restricted)$") ? data : "public";
        try (java.io.BufferedWriter exportOut = java.nio.file.Files.newBufferedWriter(java.nio.file.Paths.get("/var/app/exports/contacts.csv"), java.nio.charset.StandardCharsets.UTF_8, java.nio.file.StandardOpenOption.CREATE, java.nio.file.StandardOpenOption.APPEND)) {
            exportOut.write(notice + ",active" + System.lineSeparator());
        }
        response.setHeader("X-Export-Ready", "/exports/contacts.csv");
    }
}
