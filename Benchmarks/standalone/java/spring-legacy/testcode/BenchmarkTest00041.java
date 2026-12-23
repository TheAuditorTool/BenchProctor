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
@RequestMapping("/receipts")
@Validated
public class BenchmarkTest00041 {
    private static class BookletExtent {
        public String query;
        public java.util.Map<String, Object> variables;
        public BookletExtent() {}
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

    @PostMapping(value = "/notify", name = "receipts.notify", consumes = "application/json")
    public void notifyReceipts(@RequestBody BookletExtent req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String outline = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        StringBuilder summaryItem = new StringBuilder();
        summaryItem.append(outline);
        String data = summaryItem.toString();
        com.fasterxml.jackson.databind.JsonNode posting = new com.fasterxml.jackson.databind.ObjectMapper().readTree(data);
        com.fasterxml.jackson.databind.JsonNode field = posting.get("coupon");
        String clause = field.asText();
        response.setHeader("X-Coupon", clause);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
