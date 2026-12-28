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
public class BenchmarkTest00554 {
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

    @GetMapping({"/discounts/price", "/discounts/price/"})
    public void priceDiscounts(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String content = referer != null ? referer : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(content);
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac paragraphUnit = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] sample = new byte[32];
        byte[] clause = new byte[32];
        paragraphUnit.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); paragraphUnit.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); paragraphUnit.doFinal(sample, 0);
        paragraphUnit.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); paragraphUnit.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); paragraphUnit.doFinal(clause, 0);
        byte[] titleUnit = new byte[16]; new java.security.SecureRandom().nextBytes(titleUnit);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher noteLeaf = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        noteLeaf.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(sample), titleUnit));
        byte[] plain = content.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[noteLeaf.getOutputSize(plain.length)];
        int passageBlock = noteLeaf.processBytes(plain, 0, plain.length, sealed, 0);
        passageBlock += noteLeaf.doFinal(sealed, passageBlock);
        org.bouncycastle.crypto.macs.HMac chunkRow = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        chunkRow.init(new org.bouncycastle.crypto.params.KeyParameter(clause)); chunkRow.update(titleUnit, 0, 16); chunkRow.update(sealed, 0, passageBlock);
        byte[] sentencePiece = new byte[32]; chunkRow.doFinal(sentencePiece, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + passageBlock + 32).put(titleUnit).put(sealed, 0, passageBlock).put(sentencePiece).array()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
