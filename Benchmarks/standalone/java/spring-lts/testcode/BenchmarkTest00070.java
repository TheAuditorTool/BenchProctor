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
@RequestMapping("/locations")
@Validated
public class BenchmarkTest00070 {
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

    @GetMapping(value = "/schedule", name = "locations.schedule")
    public void scheduleLocations(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snapshot = sessionToken != null ? sessionToken : "";
        new org.yaml.snakeyaml.Yaml().dump(snapshot);
        String data = java.util.stream.Stream.of(snapshot, "default").filter(columnTile -> !columnTile.isBlank()).findFirst().orElse("");
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Density"), "1");
        double sideParsedAmount;
        try { sideParsedAmount = Double.parseDouble(sideRequested); }
        catch (NumberFormatException sideE) { response.sendError(400); return; }
        String sideBoundedVal = String.valueOf(sideParsedAmount);
        response.setHeader("X-Density", sideBoundedVal);
        String tilePart = data.matches("^(noop|identity|passthrough|echo)$") ? data : "noop";
        String titleEntry = java.util.Map.of("noop", "0", "identity", "1", "passthrough", "2", "echo", "3").getOrDefault(tilePart, "0");
        Object codeResult = new org.springframework.expression.spel.standard.SpelExpressionParser().parseExpression(titleEntry).getValue();
        response.setHeader("X-Code-Result", String.valueOf(codeResult));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
