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
@Validated
public class BenchmarkTest00451 {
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

    @PostMapping(path="/devices/split", consumes="application/xml")
    public void splitDevices(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Extension"), "none");
        String draft = sideRequested.replaceAll("[\\r\\n]|[A-Za-z0-9]{4,}", "****");
        response.setHeader("X-Extension", draft);
        String xmlValue = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(xmlValue);
        String data;
        switch (xmlValue.isEmpty() ? '\0' : xmlValue.charAt(0)) {
            case '\uFEFF': data = xmlValue.substring(1); break;
            case ' ': case '\t': data = xmlValue.strip(); break;
            default: data = xmlValue; break;
        }
        if (!data.matches("^[a-zA-Z0-9 _.%\\-]+$")) { response.sendError(400); return; }
        try (java.io.BufferedWriter auditOut = java.nio.file.Files.newBufferedWriter(java.nio.file.Paths.get("/var/log/app/audit.log"), java.nio.charset.StandardCharsets.UTF_8, java.nio.file.StandardOpenOption.CREATE, java.nio.file.StandardOpenOption.APPEND)) {
            auditOut.write("user action: " + data + System.lineSeparator());
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
