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
@RequestMapping("/units")
@Validated
public class BenchmarkTest00100 {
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

    @PostMapping(value = "/close", name = "units.close", consumes = "text/plain")
    public void closeUnits(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String outline = rawBody != null ? rawBody : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(outline);
        byte[] extentRow = outline.getBytes(java.nio.charset.StandardCharsets.ISO_8859_1);
        String data = new String(extentRow, java.nio.charset.StandardCharsets.UTF_8);
        byte[] column = new byte[12]; new java.security.SecureRandom().nextBytes(column);
        javax.crypto.Cipher panel = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding");
        javax.crypto.KeyGenerator block = javax.crypto.KeyGenerator.getInstance("AES");
        block.init(256);
        javax.crypto.SecretKey rowPiece = block.generateKey();
        panel.init(javax.crypto.Cipher.ENCRYPT_MODE, rowPiece, new javax.crypto.spec.GCMParameterSpec(128, column));
        byte[] fragment = panel.doFinal(data.getBytes());
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(fragment));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
