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
public class BenchmarkTest00187 {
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

    @GetMapping({"/venues/reconcile", "/venues/reconcile/"})
    public void reconcileVenues(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Host") String host, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String part = host != null ? host : "";
        new org.yaml.snakeyaml.Yaml().dump(part);
        String data;
        switch (part.isEmpty() ? '\0' : part.charAt(0)) {
            case '\uFEFF': data = part.substring(1); break;
            case ' ': case '\t': data = part.strip(); break;
            default: data = part; break;
        }
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        javax.crypto.Cipher extentStack = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding");
        byte[] listing = new byte[12]; new java.security.SecureRandom().nextBytes(listing);
        extentStack.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(dataKey, "AES"), new javax.crypto.spec.GCMParameterSpec(128, listing));
        javax.crypto.SealedObject card = new javax.crypto.SealedObject(data, extentStack);
        response.setHeader("X-Sealed-With", card.getAlgorithm());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
