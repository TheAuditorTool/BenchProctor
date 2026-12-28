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
public class BenchmarkTest00191 {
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

    @GetMapping("/estimates/plan")
    public void planEstimates(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sentence = xCustomHeader != null ? xCustomHeader : "";
        new org.yaml.snakeyaml.Yaml().dump(sentence);
        java.util.Map.Entry<String, Boolean> textExtent = sentence.startsWith("\uFEFF") ? java.util.Map.entry(sentence.substring(1), true) : java.util.Map.entry(sentence, false);
        String data = textExtent.getValue() ? textExtent.getKey().strip() : textExtent.getKey();
        double segment;
        try { segment = Double.parseDouble(data); }
        catch (NumberFormatException readException) { response.sendError(400); return; }
        String extent = String.valueOf(segment);
        System.setProperty("app.support.contact", extent);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
