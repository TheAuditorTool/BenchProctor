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
@RequestMapping("/plans")
@Validated
public class BenchmarkTest00350 {
    private static class BookletEntry {
        public String query;
        public java.util.Map<String, Object> variables;
        public BookletEntry() {}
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

    @PostMapping(value = "/create", name = "plans.create", consumes = "application/json")
    public void createPlans(@RequestBody BookletEntry req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String element = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(element);
        String data;
        if (element.length() > 65536) { data = element.substring(0, 65536); }
        else { data = element; }
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("cover"), "index.html");
        java.nio.file.Path titleBatch = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path snapshot = titleBatch.resolve(sideRequested).normalize();
        if (!snapshot.startsWith(titleBatch)) { response.sendError(403); return; }
        String sideCheckedPath = snapshot.toString();
        response.setHeader("X-Cover-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        try (java.io.InputStream extent = new java.io.FileInputStream("/var/app/data/" + data)) {
            response.setHeader("X-File-Bytes", String.valueOf(extent.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
