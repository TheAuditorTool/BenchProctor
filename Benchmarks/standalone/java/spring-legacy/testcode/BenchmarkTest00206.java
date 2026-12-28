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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00206 {
    private static class LedgerStack {
        public String query;
        public java.util.Map<String, Object> variables;
        public LedgerStack() {}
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

    @RequestMapping(value = "/itineraries/track", method = RequestMethod.POST, consumes = "application/json")
    @ResponseBody
    public void trackItineraries(@RequestBody LedgerStack req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String segment = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(segment);
        String passageBlock = segment.matches("^(noop|identity|passthrough|echo)$") ? segment : "noop";
        String clauseField = java.util.Map.of("noop", "0", "identity", "1", "passthrough", "2", "echo", "3").getOrDefault(passageBlock, "0");
        Object codeResult = new org.springframework.expression.spel.standard.SpelExpressionParser().parseExpression(clauseField).getValue();
        response.setHeader("X-Code-Result", String.valueOf(codeResult));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
