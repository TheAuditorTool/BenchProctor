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
public class BenchmarkTest00539 {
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

    @GetMapping("/plans/reassign")
    public void reassignPlans(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String piece = xCustomHeader != null ? xCustomHeader : "";
        new org.yaml.snakeyaml.Yaml().dump(piece);
        java.util.Properties partRow = new java.util.Properties();
        partRow.setProperty("value", "");
        java.util.Properties field = new java.util.Properties(partRow);
        if (!piece.isBlank()) { field.setProperty("value", piece); }
        String data = field.getProperty("value");
        double item;
        try { item = Double.parseDouble(data); }
        catch (NumberFormatException loadError) { response.sendError(400); return; }
        String notice = String.valueOf(item);
        System.setProperty("app.support.contact", notice);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
