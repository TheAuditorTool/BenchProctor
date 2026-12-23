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
@RequestMapping("/partners")
@Validated
public class BenchmarkTest00410 {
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

    @GetMapping(value = "/lock", name = "partners.lock")
    public void lockPartners(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String segment = xForwardedFor != null ? xForwardedFor : "";
        StringBuilder subjectPage = new StringBuilder();
        subjectPage.append(segment);
        String data = subjectPage.toString();
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        javax.crypto.Cipher title = javax.crypto.Cipher.getInstance("ChaCha20-Poly1305");
        byte[] tile = new byte[12]; new java.security.SecureRandom().nextBytes(tile);
        title.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(dataKey, "ChaCha20"), new javax.crypto.spec.IvParameterSpec(tile));
        javax.crypto.SealedObject draft = new javax.crypto.SealedObject(data, title);
        response.setHeader("X-Sealed-With", draft.getAlgorithm());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
