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
public class BenchmarkTest00279 {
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

    @GetMapping({"/trips/archive", "/trips/archive/"})
    public void archiveTrips(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("cover");
        if (sideRequested != null) {
            java.nio.file.Path item = java.nio.file.Paths.get("/var/app/data");
            java.nio.file.Path sentenceSheet = item.resolve(sideRequested).normalize();
            if (!sentenceSheet.startsWith(item)) { response.sendError(403); return; }
            String sideCheckedPath = sentenceSheet.toString();
            response.setHeader("X-Cover-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        }
        String uaValue = userAgent != null ? userAgent : "";
        String data = uaValue.isEmpty() ? "default" : uaValue;
        org.springframework.core.io.Resource passage = new org.springframework.core.io.FileSystemResource("/var/app/data/" + data);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream entry = passage.getInputStream()) {
            entry.transferTo(response.getOutputStream());
        }
    }
}
