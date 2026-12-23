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
public class BenchmarkTest00239 {
    private static class DossierUnit {
        public String query;
        public java.util.Map<String, Object> variables;
        public DossierUnit() {}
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

    @PostMapping(value = {"/transfers/resume", "/transfers/resume/"}, consumes = "application/json")
    public void resumeTransfers(@RequestBody DossierUnit req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String portion = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        java.util.Map<String, String> noticeCard = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        noticeCard.putAll(java.util.Map.of("value", portion));
        String data = noticeCard.get("value");
        if (!("true".equals(data) || "false".equals(data))) { response.sendError(400); return; }
        System.err.println("user action: " + data);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
