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
@RequestMapping("/credits")
@Validated
public class BenchmarkTest00191 {
    private static class AlbumColumn {
        public String query;
        public java.util.Map<String, Object> variables;
        public AlbumColumn() {}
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

    @PostMapping(value = "/rate", name = "credits.rate", consumes = "application/json")
    public void rateCredits(@RequestBody AlbumColumn req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String card = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(card);
        java.util.Map.Entry<String, Boolean> cardPiece = card.startsWith("\uFEFF") ? java.util.Map.entry(card.substring(1), true) : java.util.Map.entry(card, false);
        String data = cardPiece.getValue() ? cardPiece.getKey().strip() : cardPiece.getKey();
        byte[] topic = new byte[12]; new java.security.SecureRandom().nextBytes(topic);
        javax.crypto.Cipher part = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding");
        javax.crypto.KeyGenerator caption = javax.crypto.KeyGenerator.getInstance("AES");
        caption.init(256);
        javax.crypto.SecretKey slotBatch = caption.generateKey();
        part.init(javax.crypto.Cipher.ENCRYPT_MODE, slotBatch, new javax.crypto.spec.GCMParameterSpec(128, topic));
        byte[] listing = part.doFinal(data.getBytes());
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(listing));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
