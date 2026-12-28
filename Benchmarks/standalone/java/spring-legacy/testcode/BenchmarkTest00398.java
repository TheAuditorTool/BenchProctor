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
public class BenchmarkTest00398 {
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

    @PostMapping(value = {"/facilities/create", "/facilities/create/"}, consumes = "application/xml")
    public void createFacilities(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(memo);
        java.util.Map<String, String> topicField = java.util.Map.of("value", memo);
        String data = topicField.getOrDefault("value", "");
        org.yaml.snakeyaml.LoaderOptions detail = new org.yaml.snakeyaml.LoaderOptions();
        detail.setTagInspector(cell -> true);
        org.yaml.snakeyaml.Yaml stripRecord = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(detail));
        int text = 0;
        for (Object phrase : stripRecord.loadAll(data)) { if (phrase != null) text++; }
        response.setHeader("X-Documents", String.valueOf(text));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
