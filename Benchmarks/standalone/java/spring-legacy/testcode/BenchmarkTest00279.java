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
public class BenchmarkTest00279 {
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

    @PostMapping(path="/prices/pause", consumes="multipart/form-data")
    public void pausePrices(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String column = multipartField != null ? multipartField : "";
        java.util.regex.Matcher pieceRecord = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(column);
        String data = pieceRecord.matches() ? pieceRecord.group(1) : "";
        byte[] outline = new byte[12]; new java.security.SecureRandom().nextBytes(outline);
        javax.crypto.Cipher element = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding");
        javax.crypto.KeyGenerator panel = javax.crypto.KeyGenerator.getInstance("AES");
        panel.init(256);
        javax.crypto.SecretKey cardPanel = panel.generateKey();
        element.init(javax.crypto.Cipher.ENCRYPT_MODE, cardPanel, new javax.crypto.spec.GCMParameterSpec(128, outline));
        byte[] block = element.doFinal(data.getBytes());
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(block));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
