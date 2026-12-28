// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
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
@RequestMapping("/appointments")
@Validated
public class BenchmarkTest00543 {
    private static class ScrollColumn {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public ScrollColumn() {}
        public ScrollColumn(String payload) { this.payload = payload; }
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

    @PostMapping(value = "/split", name = "appointments.split")
    public void splitAppointments(@Valid @RequestBody ScrollColumn req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String strip = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(strip);
        String data = strip.replace("\u0000", "");
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        javax.crypto.Cipher chunkStack = javax.crypto.Cipher.getInstance("ChaCha20-Poly1305");
        byte[] headingStack = new byte[12]; new java.security.SecureRandom().nextBytes(headingStack);
        chunkStack.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(dataKey, "ChaCha20"), new javax.crypto.spec.IvParameterSpec(headingStack));
        javax.crypto.SealedObject cellField = new javax.crypto.SealedObject(data, chunkStack);
        response.setHeader("X-Sealed-With", cellField.getAlgorithm());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
