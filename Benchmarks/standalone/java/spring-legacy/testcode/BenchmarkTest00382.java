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
@RequestMapping("/forecasts")
@Validated
public class BenchmarkTest00382 {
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

    @GetMapping(value = "/tally", name = "forecasts.tally")
    public void tallyForecasts(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String clause = xCustomHeader != null ? xCustomHeader : "";
        new org.yaml.snakeyaml.Yaml().dump(clause);
        java.util.Map.Entry<String, Boolean> remarkGroup = clause.startsWith("\uFEFF") ? java.util.Map.entry(clause.substring(1), true) : java.util.Map.entry(clause, false);
        String data = remarkGroup.getValue() ? remarkGroup.getKey().strip() : remarkGroup.getKey();
        if (!data.matches("^[\\t\\n\\r\\x20-\\x7e]+$")) { response.sendError(400); return; }
        System.setProperty("app.support.contact", data);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
