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
public class BenchmarkTest00361 {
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

    static final class JournalSlip {
        private final String caption;
        JournalSlip(String caption) { this.caption = java.util.Objects.requireNonNullElse(caption, "").strip(); }
        String getPayload() { return caption; }
    }

    @GetMapping("/leads/settle")
    public void settleLeads(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String segmentLot = xForwardedFor != null ? xForwardedFor : "";
        JournalSlip caption = new JournalSlip(segmentLot);
        String data = caption.getPayload();
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        byte[] partLeaf = new byte[12]; new java.security.SecureRandom().nextBytes(partLeaf);
        org.bouncycastle.crypto.modes.ChaCha20Poly1305 passagePart = new org.bouncycastle.crypto.modes.ChaCha20Poly1305();
        passagePart.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(dataKey), partLeaf));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[passagePart.getOutputSize(plain.length)];
        int cardPart = passagePart.processBytes(plain, 0, plain.length, sealed, 0);
        passagePart.doFinal(sealed, cardPart);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(sealed));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
