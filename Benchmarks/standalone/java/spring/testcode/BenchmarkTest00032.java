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
@RequestMapping("/memberships")
@Validated
public class BenchmarkTest00032 {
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

    @GetMapping(value = "/split", name = "memberships.split")
    public void splitMemberships(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Accept") String accept, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String acceptValue = accept != null ? accept : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(acceptValue);
        java.util.List<String> tokens = new java.util.ArrayList<>();
        for (String token : acceptValue.split(",")) { tokens.add(token.trim()); }
        String data = String.join(",", tokens);
        java.util.Map<String, String> destinations = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String targetUrl = destinations.get(data);
        if (targetUrl == null) { response.sendError(400, "unknown destination"); return; }
        response.setStatus(HttpServletResponse.SC_FOUND);
        response.setHeader("Location", targetUrl);
    }
}
