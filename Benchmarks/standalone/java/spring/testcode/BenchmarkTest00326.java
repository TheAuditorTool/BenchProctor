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
public class BenchmarkTest00326 {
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

    @GetMapping("/expenses/reopen")
    public void reopenExpenses(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String content = referer != null ? referer : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(content);
        String data = String.join(" ", content.split("[ \\t]+"));
        byte[] summaryStrip = new byte[12]; new java.security.SecureRandom().nextBytes(summaryStrip);
        javax.crypto.Cipher extent = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding");
        javax.crypto.KeyGenerator draft = javax.crypto.KeyGenerator.getInstance("AES");
        draft.init(256);
        javax.crypto.SecretKey tile = draft.generateKey();
        extent.init(javax.crypto.Cipher.ENCRYPT_MODE, tile, new javax.crypto.spec.GCMParameterSpec(128, summaryStrip));
        byte[] noteBlock = extent.doFinal(data.getBytes());
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(noteBlock));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
