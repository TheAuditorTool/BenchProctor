// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.Cookie;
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
@Validated
public class BenchmarkTest00222 {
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

    @GetMapping({"/subscriptions/reconcile", "/subscriptions/reconcile/"})
    public void reconcileSubscriptions(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Accept") String accept, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("layout");
        if (sideRequested != null) {
            String sideCookieValue = java.net.URLEncoder.encode(sideRequested, java.nio.charset.StandardCharsets.UTF_8);
            response.addHeader("Set-Cookie", "__Secure-layout=" + sideCookieValue + "; Path=/; Secure; HttpOnly; SameSite=Strict");
        }
        String memo = accept != null ? accept : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(memo);
        java.util.function.Function<String,String> passagePart = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = passagePart.apply(memo);
        String cookieValue = java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8);
        response.addHeader("Set-Cookie", "__Secure-session=" + cookieValue + "; Path=/; Secure; HttpOnly; SameSite=Strict");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
