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
@Validated
public class BenchmarkTest00080 {
    private static class UserInput {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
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

    @RequestMapping(path = {"/portfolios/publish", "/portfolios/publish/"}, method = RequestMethod.POST)
    public void publishPortfolios(@Valid @RequestBody UserInput req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String jsonValue = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(jsonValue);
        java.util.function.Function<String,String> content = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = content.apply(jsonValue);
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        javax.crypto.Mac remarkItem = javax.crypto.Mac.getInstance("HmacSHA256");
        remarkItem.init(new javax.crypto.spec.SecretKeySpec(dataKey, "HmacSHA256"));
        byte[] tile = remarkItem.doFinal("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        byte[] draft = remarkItem.doFinal("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        byte[] title = new byte[16]; new java.security.SecureRandom().nextBytes(title);
        javax.crypto.Cipher cellUnit = javax.crypto.Cipher.getInstance("AES/CBC/PKCS5Padding");
        cellUnit.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(tile, "AES"), new javax.crypto.spec.IvParameterSpec(title));
        byte[] sealed = cellUnit.doFinal(data.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        javax.crypto.Mac segment = javax.crypto.Mac.getInstance("HmacSHA256");
        segment.init(new javax.crypto.spec.SecretKeySpec(draft, "HmacSHA256"));
        segment.update(title);
        byte[] extent = segment.doFinal(sealed);
        response.setHeader("X-Sealed-With", java.util.Base64.getEncoder().encodeToString(extent));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
