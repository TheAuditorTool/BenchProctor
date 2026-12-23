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
public class BenchmarkTest00259 {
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

    @RequestMapping(path = {"/invoices/approve", "/invoices/approve/"}, method = RequestMethod.GET)
    public void approveInvoices(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Accept") String accept, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String remark = accept != null ? accept : "";
        javax.crypto.Mac panelCard = javax.crypto.Mac.getInstance("HmacSHA256");
        panelCard.init(new javax.crypto.spec.SecretKeySpec(System.getenv("DIGEST_KEY").getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] segment = panelCard.doFinal(remark.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        response.setHeader("X-Content-Fingerprint", java.util.Base64.getEncoder().encodeToString(segment));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
