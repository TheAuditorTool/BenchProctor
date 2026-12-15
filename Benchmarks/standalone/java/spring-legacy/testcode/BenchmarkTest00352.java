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
@RequestMapping("/wishlists")
@Validated
public class BenchmarkTest00352 {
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

    @PostMapping(value = "/rate", name = "wishlists.rate", consumes = "text/plain")
    public void rateWishlists(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String rawData = rawBody != null ? rawBody : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(rawData);
        java.util.function.Function<String,String> transform = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = transform.apply(rawData);
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac keyDeriver = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] encKey = new byte[32];
        byte[] macKey = new byte[32];
        keyDeriver.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); keyDeriver.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); keyDeriver.doFinal(encKey, 0);
        keyDeriver.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); keyDeriver.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); keyDeriver.doFinal(macKey, 0);
        byte[] cbcIv = new byte[16]; new java.security.SecureRandom().nextBytes(cbcIv);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher cbcMode = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        cbcMode.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(encKey), cbcIv));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[cbcMode.getOutputSize(plain.length)];
        int sealedLen = cbcMode.processBytes(plain, 0, plain.length, sealed, 0);
        sealedLen += cbcMode.doFinal(sealed, sealedLen);
        org.bouncycastle.crypto.macs.HMac tagMac = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        tagMac.init(new org.bouncycastle.crypto.params.KeyParameter(macKey)); tagMac.update(cbcIv, 0, 16); tagMac.update(sealed, 0, sealedLen);
        byte[] tag = new byte[32]; tagMac.doFinal(tag, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + sealedLen + 32).put(cbcIv).put(sealed, 0, sealedLen).put(tag).array()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
