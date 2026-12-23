// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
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
@RequestMapping("/tasks")
@Validated
public class BenchmarkTest00140 {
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

    @GetMapping(value = "/duplicate", name = "tasks.duplicate")
    public void duplicateTasks(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String portion = userAgent != null ? userAgent : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(portion);
        java.security.MessageDigest itemExtent = java.security.MessageDigest.getInstance("SHA3-256");
        java.security.DigestInputStream panel = new java.security.DigestInputStream(new java.io.ByteArrayInputStream(portion.getBytes(java.nio.charset.StandardCharsets.UTF_8)), itemExtent);
        panel.transferTo(java.io.OutputStream.nullOutputStream());
        response.setHeader("X-Content-Digest", java.util.Base64.getEncoder().encodeToString(itemExtent.digest()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
