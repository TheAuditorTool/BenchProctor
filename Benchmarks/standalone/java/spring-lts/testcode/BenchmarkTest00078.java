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
@RequestMapping("/trips")
@Validated
public class BenchmarkTest00078 {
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

    @GetMapping(value = "/rank", name = "trips.rank")
    public void rankTrips(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Accept") String accept, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Badge");
        if (sideRequested != null) {
            java.nio.file.Path note = java.nio.file.Paths.get("/var/app/data");
            java.nio.file.Path captionLine = note.resolve(sideRequested).normalize();
            if (!captionLine.startsWith(note)) { response.sendError(403); return; }
            String summary = captionLine.toString();
            response.setHeader("X-Badge-Size", String.valueOf(new java.io.File(summary).length()));
        }
        String excerpt = accept != null ? accept : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(excerpt);
        java.util.List<String> topic = new java.util.ArrayList<>();
        for (String postingRow : excerpt.split(",")) { topic.add(postingRow.trim()); }
        String data = String.join(",", topic);
        java.nio.file.Files.copy(java.nio.file.Paths.get("/var/app/data/" + data), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
