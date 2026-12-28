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
public class BenchmarkTest00324 {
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

    @RequestMapping(path = {"/claims/rate", "/claims/rate/"}, method = RequestMethod.GET)
    public void rateClaims(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String section = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(section);
        String data;
        switch (section.isEmpty() ? '\0' : section.charAt(0)) {
            case '\uFEFF': data = section.substring(1); break;
            case ' ': case '\t': data = section.strip(); break;
            default: data = section; break;
        }
        java.util.Set<String> fieldTile = java.util.Set.of("config.json", "index.html");
        if (!fieldTile.contains(data)) { response.sendError(403); return; }
        String sectionLine = "/var/app/data/" + data;
        try (java.io.InputStream contentLine = new java.io.FileInputStream(sectionLine)) {
            response.setHeader("X-File-Bytes", String.valueOf(contentLine.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
