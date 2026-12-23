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
public class BenchmarkTest00287 {
    private static class RosterSheet {
        public String query;
        public java.util.Map<String, Object> variables;
        public RosterSheet() {}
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

    @PostMapping(value = {"/projects/hold", "/projects/hold/"}, consumes = "application/json")
    public void holdProjects(@RequestBody RosterSheet req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String column = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(column);
        String data = column.substring(0, Math.min(column.length(), 1048576));
        java.util.zip.Checksum blockBatch = new java.util.zip.CRC32();
        blockBatch.update(data.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        response.setHeader("X-Content-Fingerprint", Long.toHexString(blockBatch.getValue()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
