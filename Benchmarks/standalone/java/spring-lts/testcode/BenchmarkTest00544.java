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
@RequestMapping("/timesheets")
@Validated
public class BenchmarkTest00544 {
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

    @PostMapping(value = "/price", name = "timesheets.price", consumes = "multipart/form-data")
    public void priceTimesheets(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String listing = multipartField != null ? multipartField : "";
        java.util.Map.Entry<String, Boolean> textStack = listing.startsWith("\uFEFF") ? java.util.Map.entry(listing.substring(1), true) : java.util.Map.entry(listing, false);
        String data = textStack.getValue() ? textStack.getKey().strip() : textStack.getKey();
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        byte[] part = new byte[12]; new java.security.SecureRandom().nextBytes(part);
        org.bouncycastle.crypto.modes.ChaCha20Poly1305 topic = new org.bouncycastle.crypto.modes.ChaCha20Poly1305();
        topic.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(dataKey), part));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[topic.getOutputSize(plain.length)];
        int entryItem = topic.processBytes(plain, 0, plain.length, sealed, 0);
        topic.doFinal(sealed, entryItem);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(sealed));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
