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
public class BenchmarkTest00168 {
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

    @RequestMapping(path = {"/dispatches/assign", "/dispatches/assign/"}, method = RequestMethod.GET)
    public void assignDispatches(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Compact"), "false");
        if (!("true".equals(sideRequested) || "false".equals(sideRequested))) { response.sendError(400); return; }
        response.setHeader("X-Compact", sideRequested);
        String topic = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String phraseField = topic.indexOf(':') >= 0 ? topic.substring(0, topic.indexOf(':')) : topic;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(phraseField);
        java.util.Map.Entry<String, Boolean> title = phraseField.startsWith("\uFEFF") ? java.util.Map.entry(phraseField.substring(1), true) : java.util.Map.entry(phraseField, false);
        String data = title.getValue() ? title.getKey().strip() : title.getKey();
        double listing;
        try { listing = Double.parseDouble(data); }
        catch (NumberFormatException taskError) { response.sendError(400); return; }
        String extent = String.valueOf(listing);
        Object codeResult = new org.springframework.expression.spel.standard.SpelExpressionParser().parseExpression(extent).getValue();
        response.setHeader("X-Code-Result", String.valueOf(codeResult));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
