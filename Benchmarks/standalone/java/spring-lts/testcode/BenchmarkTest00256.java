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
public class BenchmarkTest00256 {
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

    record ChronicleGroup(String payload) {
        ChronicleGroup { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @GetMapping({"/rewards/notify", "/rewards/notify/"})
    public void notifyRewards(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-Host") String forwardedHost, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String quoteStack = forwardedHost != null ? forwardedHost : "";
        new org.yaml.snakeyaml.Yaml().dump(quoteStack);
        ChronicleGroup payload = new ChronicleGroup(quoteStack);
        String data = payload.payload();
        String sideRequested = request.getParameter("region");
        if (sideRequested != null) {
            String sideProcessed = sideRequested.matches("^(noop|identity|passthrough|echo)$") ? sideRequested : "noop";
            response.setHeader("X-Region", sideProcessed);
        }
        double outline;
        try { outline = Double.parseDouble(data); }
        catch (NumberFormatException taskProblem) { response.sendError(400); return; }
        String title = String.valueOf(outline);
        Object codeResult = new org.springframework.expression.spel.standard.SpelExpressionParser().parseExpression(title).getValue();
        response.setHeader("X-Code-Result", String.valueOf(codeResult));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
