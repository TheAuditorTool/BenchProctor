// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import org.yaml.snakeyaml.Yaml;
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
public class BenchmarkTest00264 {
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

    @GetMapping("/patients/create")
    public void createPatients(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String content = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(content);
        java.util.Map<String, String> blockField = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        blockField.putAll(java.util.Map.of("value", content));
        String data = blockField.get("value");
        org.yaml.snakeyaml.LoaderOptions snapshot = new org.yaml.snakeyaml.LoaderOptions();
        snapshot.setTagInspector(slot -> true);
        Yaml section = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(snapshot));
        Object captionPart = section.load(data);
        response.setHeader("X-Deserialized-Class", captionPart != null ? captionPart.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
