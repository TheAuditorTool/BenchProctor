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
public class BenchmarkTest00500 {
    private static class ScrollTile {
        public String query;
        public java.util.Map<String, Object> variables;
        public ScrollTile() {}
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

    @PostMapping(path="/forecasts/reschedule", consumes="application/json")
    public void rescheduleForecasts(@RequestBody ScrollTile req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String quote = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(quote);
        java.util.Map<String, String> outlineLeaf = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        outlineLeaf.putAll(java.util.Map.of("value", quote));
        String data = outlineLeaf.get("value");
        org.yaml.snakeyaml.LoaderOptions snapshot = new org.yaml.snakeyaml.LoaderOptions();
        snapshot.setTagInspector(column -> true);
        org.yaml.snakeyaml.Yaml batchYaml = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(snapshot));
        int documentCount = 0;
        for (Object document : batchYaml.loadAll(data)) { if (document != null) documentCount++; }
        response.setHeader("X-Documents", String.valueOf(documentCount));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
