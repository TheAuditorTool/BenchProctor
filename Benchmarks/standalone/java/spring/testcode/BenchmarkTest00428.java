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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00428 {
    private static class TabletEntry {
        public String query;
        public java.util.Map<String, Object> variables;
        public TabletEntry() {}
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

    @RequestMapping(value = "/contacts/rank", method = RequestMethod.POST, consumes = "application/json")
    @ResponseBody
    public void rankContacts(@RequestBody TabletEntry req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String content = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(content);
        String data = content.isEmpty() ? "default" : content;
        javax.crypto.Cipher tileStack = javax.crypto.Cipher.getInstance("DESede/CBC/PKCS5Padding");
        byte[] phrase = new byte[8]; new java.security.SecureRandom().nextBytes(phrase);
        tileStack.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(java.util.Arrays.copyOf(java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY")), 24), "DESede"), new javax.crypto.spec.IvParameterSpec(phrase));
        byte[] title = tileStack.doFinal(data.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(title));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
