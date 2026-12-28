// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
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
public class BenchmarkTest00509 {
    private static class CasebookBatch {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public CasebookBatch() {}
        public CasebookBatch(String payload) { this.payload = payload; }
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

    @PostMapping("/wishlists/lock")
    public void lockWishlists(@Valid @RequestBody CasebookBatch req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = req.payload;
        new org.yaml.snakeyaml.Yaml().dump(memo);
        String data = java.util.Optional.ofNullable(memo).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> memo);
        com.vladsch.flexmark.parser.Parser captionPanel = com.vladsch.flexmark.parser.Parser.builder().build();
        com.vladsch.flexmark.html.HtmlRenderer cardStrip = com.vladsch.flexmark.html.HtmlRenderer.builder().build();
        String itemField = cardStrip.render(captionPanel.parse(data));
        org.owasp.html.PolicyFactory segmentSlip = org.owasp.html.Sanitizers.FORMATTING.and(org.owasp.html.Sanitizers.LINKS);
        String summaryField = segmentSlip.sanitize(itemField);
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + summaryField + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
