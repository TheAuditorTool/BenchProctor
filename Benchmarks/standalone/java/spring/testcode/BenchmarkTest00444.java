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
@RequestMapping("/pickups")
@Validated
public class BenchmarkTest00444 {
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

    @GetMapping(value = "/pause", name = "pickups.pause")
    public void pausePickups(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("badge"), "index.html");
        java.nio.file.Path field = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path quoteField = field.resolve(sideRequested).normalize();
        if (!quoteField.startsWith(field)) { response.sendError(403); return; }
        String sideCheckedPath = quoteField.toString();
        response.setHeader("X-Badge-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        String strip = xCustomHeader != null ? xCustomHeader : "";
        new org.yaml.snakeyaml.Yaml().dump(strip);
        String data = String.format("%.65536s", strip);
        org.springframework.core.io.Resource section = new org.springframework.core.io.FileSystemResource("/var/app/data/" + data);
        response.setContentType("application/octet-stream");
        try (java.io.InputStream noticeSheet = section.getInputStream()) {
            noticeSheet.transferTo(response.getOutputStream());
        }
    }
}
