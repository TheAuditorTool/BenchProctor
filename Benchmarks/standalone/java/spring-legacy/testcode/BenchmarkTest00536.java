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
public class BenchmarkTest00536 {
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

    @PostMapping(path="/parcels/price", consumes="multipart/form-data")
    public void priceParcels(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String column = multipartField != null ? multipartField : "";
        java.util.regex.Matcher quotePart = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(column);
        String data = quotePart.matches() ? quotePart.group(1) : "";
        javax.crypto.Cipher panel = javax.crypto.Cipher.getInstance("DESede/CBC/PKCS5Padding");
        byte[] block = new byte[8]; new java.security.SecureRandom().nextBytes(block);
        panel.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(java.util.Arrays.copyOf(java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY")), 24), "DESede"), new javax.crypto.spec.IvParameterSpec(block));
        byte[] outline = panel.doFinal(data.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(outline));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
