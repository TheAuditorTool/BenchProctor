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
@RequestMapping("/courses")
@Validated
public class BenchmarkTest00037 {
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

    private static String arrangeSlip(String v) { return v.strip(); }

    @PostMapping(value = "/activate", name = "courses.activate")
    public void activateCourses(@jakarta.validation.constraints.Size(max = 100) @RequestParam("tags") java.util.List<String> tags, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        new org.yaml.snakeyaml.Yaml().dump(excerpt);
        String data = arrangeSlip(excerpt);
        java.nio.file.Path paragraphRecord = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path topic = paragraphRecord.resolve(data).normalize();
        if (!topic.startsWith(paragraphRecord)) { response.sendError(403); return; }
        String part = topic.toString();
        org.springframework.core.io.Resource chunkPart = new org.springframework.core.io.FileSystemResource(part);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream snapshotCard = chunkPart.getInputStream()) {
            snapshotCard.transferTo(response.getOutputStream());
        }
    }
}
