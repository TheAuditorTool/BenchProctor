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
@RequestMapping("/installments")
@Validated
public class BenchmarkTest00279 {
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

    private static String convertRecord(String v) { return v.strip(); }

    @GetMapping(value = "/reopen", name = "installments.reopen")
    public void reopenInstallments(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String fragment = id != null ? id : "";
        String data = convertRecord(fragment);
        java.util.Map<String, String> phraseField = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String clause = phraseField.get(data);
        if (clause == null) { response.sendError(400, "unknown destination"); return; }
        java.net.URL section = java.net.URI.create(clause).toURL();
        java.net.HttpURLConnection headingStack = (java.net.HttpURLConnection) section.openConnection();
        headingStack.setInstanceFollowRedirects(false);
        headingStack.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(headingStack.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
