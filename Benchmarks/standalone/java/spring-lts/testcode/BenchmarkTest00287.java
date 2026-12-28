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
public class BenchmarkTest00287 {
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

    @PostMapping({"/badges/unlock", "/badges/unlock/"})
    public void unlockBadges(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String draft = field != null ? field : "";
        String data = java.util.Optional.ofNullable(draft).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> draft);
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        javax.crypto.Cipher contentColumn = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding");
        byte[] subject = new byte[12]; new java.security.SecureRandom().nextBytes(subject);
        contentColumn.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(dataKey, "AES"), new javax.crypto.spec.GCMParameterSpec(128, subject));
        javax.crypto.SealedObject phraseStrip = new javax.crypto.SealedObject(data, contentColumn);
        response.setHeader("X-Sealed-With", phraseStrip.getAlgorithm());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
