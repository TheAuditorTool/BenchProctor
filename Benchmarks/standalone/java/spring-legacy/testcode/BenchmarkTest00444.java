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
public class BenchmarkTest00444 {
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

    @RequestMapping(path = {"/teams/merge", "/teams/merge/"}, method = RequestMethod.GET)
    public void mergeTeams(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Host") String host, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String hostValue = host != null ? host : "";
        new org.yaml.snakeyaml.Yaml().dump(hostValue);
        String data = String.join(" ", hostValue.split("[ \\t]+"));
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        javax.crypto.Mac keyDeriver = javax.crypto.Mac.getInstance("HmacSHA256");
        keyDeriver.init(new javax.crypto.spec.SecretKeySpec(dataKey, "HmacSHA256"));
        byte[] encKey = keyDeriver.doFinal("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        byte[] macKey = keyDeriver.doFinal("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        byte[] cbcIv = new byte[16]; new java.security.SecureRandom().nextBytes(cbcIv);
        javax.crypto.Cipher envelopeCipher = javax.crypto.Cipher.getInstance("AES/CBC/PKCS5Padding");
        envelopeCipher.init(javax.crypto.Cipher.ENCRYPT_MODE, new javax.crypto.spec.SecretKeySpec(encKey, "AES"), new javax.crypto.spec.IvParameterSpec(cbcIv));
        byte[] sealed = envelopeCipher.doFinal(data.getBytes(java.nio.charset.StandardCharsets.UTF_8));
        javax.crypto.Mac tagMac = javax.crypto.Mac.getInstance("HmacSHA256");
        tagMac.init(new javax.crypto.spec.SecretKeySpec(macKey, "HmacSHA256"));
        tagMac.update(cbcIv);
        byte[] tag = tagMac.doFinal(sealed);
        response.setHeader("X-Sealed-With", java.util.Base64.getEncoder().encodeToString(tag));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
