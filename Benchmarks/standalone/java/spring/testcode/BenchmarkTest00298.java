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
public class BenchmarkTest00298 {
    private static class DossierEntry {
        public String query;
        public java.util.Map<String, Object> variables;
        public DossierEntry() {}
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

    @RequestMapping(value = "/wishlists/reserve", method = RequestMethod.POST, consumes = "application/json")
    @ResponseBody
    public void reserveWishlists(@RequestBody DossierEntry req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String extent = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(extent);
        String data = extent.isEmpty() ? "default" : extent;
        byte[] snapshotLot = new byte[12]; new java.security.SecureRandom().nextBytes(snapshotLot);
        javax.crypto.Cipher segment = javax.crypto.Cipher.getInstance("AES/GCM/NoPadding");
        javax.crypto.KeyGenerator content = javax.crypto.KeyGenerator.getInstance("AES");
        content.init(256);
        javax.crypto.SecretKey title = content.generateKey();
        segment.init(javax.crypto.Cipher.ENCRYPT_MODE, title, new javax.crypto.spec.GCMParameterSpec(128, snapshotLot));
        byte[] slotSheet = segment.doFinal(data.getBytes());
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(slotSheet));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
