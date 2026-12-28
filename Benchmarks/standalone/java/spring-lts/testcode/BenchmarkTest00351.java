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
public class BenchmarkTest00351 {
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

    @RequestMapping(path = {"/fleets/lock", "/fleets/lock/"}, method = RequestMethod.GET)
    public void lockFleets(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String strip = xForwardedFor != null ? xForwardedFor : "";
        new org.yaml.snakeyaml.Yaml().dump(strip);
        String data = java.util.stream.Stream.of(strip, "default").filter(cardPiece -> !cardPiece.isBlank()).findFirst().orElse("");
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("verbose"), "false");
        if (!("true".equals(sideRequested) || "false".equals(sideRequested))) { response.sendError(400); return; }
        response.setHeader("X-Verbose", sideRequested);
        String snapshot = data.matches("^(noop|identity|passthrough|echo)$") ? data : "noop";
        String recordBatch = java.util.Map.of("noop", "0", "identity", "1", "passthrough", "2", "echo", "3").getOrDefault(snapshot, "0");
        Object codeResult = new org.springframework.expression.spel.standard.SpelExpressionParser().parseExpression(recordBatch).getValue();
        response.setHeader("X-Code-Result", String.valueOf(codeResult));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
