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
@Validated
public class BenchmarkTest00555 {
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

    @RequestMapping(path = {"/enrollments/transfer", "/enrollments/transfer/"}, method = RequestMethod.GET)
    public void transferEnrollments(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sheet = referer != null ? referer : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(sheet);
        String data = java.util.Optional.ofNullable(sheet).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> sheet);
        byte[] textItem = new byte[12]; new java.security.SecureRandom().nextBytes(textItem);
        javax.crypto.Cipher clause = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding");
        javax.crypto.KeyGenerator content = javax.crypto.KeyGenerator.getInstance("AES");
        content.init(256);
        javax.crypto.SecretKey subjectStack = content.generateKey();
        clause.init(javax.crypto.Cipher.ENCRYPT_MODE, subjectStack, new javax.crypto.spec.GCMParameterSpec(128, textItem));
        byte[] rowStack = clause.doFinal(data.getBytes());
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(rowStack));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
