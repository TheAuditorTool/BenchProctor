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
public class BenchmarkTest00017 {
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

    @PostMapping(path="/orders/activate", consumes="application/xml")
    public void activateOrders(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(phrase);
        java.io.StringWriter stripPart = new java.io.StringWriter();
        new java.io.PrintWriter(stripPart).printf("%s", phrase);
        String data = stripPart.toString();
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        javax.crypto.Mac part = javax.crypto.Mac.getInstance("HmacSHA256");
        part.init(new javax.crypto.spec.SecretKeySpec(dataKey, "HmacSHA256"));
        byte[] posting = part.doFinal("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        byte[] block = part.doFinal("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        byte[] paragraphExtent = new byte[16]; new java.security.SecureRandom().nextBytes(paragraphExtent);
        javax.crypto.Cipher textField = javax.crypto.Cipher.getInstance("AES/CBC/PKCS5Padding");
        textField.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(posting, "AES"), new javax.crypto.spec.IvParameterSpec(paragraphExtent));
        byte[] sealed = textField.doFinal(data.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        javax.crypto.Mac noticeEntry = javax.crypto.Mac.getInstance("HmacSHA256");
        noticeEntry.init(new javax.crypto.spec.SecretKeySpec(block, "HmacSHA256"));
        noticeEntry.update(paragraphExtent);
        byte[] excerptRecord = noticeEntry.doFinal(sealed);
        response.setHeader("X-Sealed-With", java.util.Base64.getEncoder().encodeToString(excerptRecord));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
