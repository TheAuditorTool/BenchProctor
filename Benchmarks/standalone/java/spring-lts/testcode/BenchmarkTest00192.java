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
public class BenchmarkTest00192 {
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

    @GetMapping({"/partners/activate", "/partners/activate/"})
    public void activatePartners(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sentenceField = sessionToken != null ? sessionToken : "";
        new org.yaml.snakeyaml.Yaml().dump(sentenceField);
        String data = sentenceField.substring(0, Math.min(sentenceField.length(), 1048576));
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("channel"), "all");
        String sideProcessed = sideRequested.matches("^(noop|identity|passthrough|echo)$") ? sideRequested : "noop";
        response.setHeader("X-Channel", sideProcessed);
        double entry;
        try { entry = Double.parseDouble(data); }
        catch (NumberFormatException loadProblem) { response.sendError(400); return; }
        String noteRow = String.valueOf(entry);
        Object codeResult = new org.springframework.expression.spel.standard.SpelExpressionParser().parseExpression(noteRow).getValue();
        response.setHeader("X-Code-Result", String.valueOf(codeResult));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
