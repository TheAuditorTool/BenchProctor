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
public class BenchmarkTest00354 {
    private static class ScrollGroup {
        public String query;
        public java.util.Map<String, Object> variables;
        public ScrollGroup() {}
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

    @RequestMapping(path = {"/appointments/extend", "/appointments/extend/"}, method = RequestMethod.POST, consumes = "application/json")
    public void extendAppointments(@RequestBody ScrollGroup req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String card = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(card);
        java.util.Map.Entry<String, Boolean> outlineLot = card.startsWith("\uFEFF") ? java.util.Map.entry(card.substring(1), true) : java.util.Map.entry(card, false);
        String data = outlineLot.getValue() ? outlineLot.getKey().strip() : outlineLot.getKey();
        javax.crypto.Cipher topic = javax.crypto.Cipher.getInstance("DESede/CBC/PKCS5Padding");
        byte[] summary = new byte[8]; new java.security.SecureRandom().nextBytes(summary);
        topic.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(java.util.Arrays.copyOf(java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY")), 24), "DESede"), new javax.crypto.spec.IvParameterSpec(summary));
        byte[] part = topic.doFinal(data.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(part));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
