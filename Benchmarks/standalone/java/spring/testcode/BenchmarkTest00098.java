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
@RequestMapping("/units")
@Validated
public class BenchmarkTest00098 {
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

    @PostMapping(value = "/tally", name = "units.tally", consumes = "text/plain")
    public void tallyUnits(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String title = rawBody != null ? rawBody : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(title);
        String data = java.util.Optional.ofNullable(title).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> title);
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac segmentPanel = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] block = new byte[32];
        byte[] part = new byte[32];
        segmentPanel.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); segmentPanel.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); segmentPanel.doFinal(block, 0);
        segmentPanel.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); segmentPanel.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); segmentPanel.doFinal(part, 0);
        byte[] memo = new byte[16]; new java.security.SecureRandom().nextBytes(memo);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher outlineLine = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        outlineLine.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(block), memo));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[outlineLine.getOutputSize(plain.length)];
        int remark = outlineLine.processBytes(plain, 0, plain.length, sealed, 0);
        remark += outlineLine.doFinal(sealed, remark);
        org.bouncycastle.crypto.macs.HMac phrase = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        phrase.init(new org.bouncycastle.crypto.params.KeyParameter(part)); phrase.update(memo, 0, 16); phrase.update(sealed, 0, remark);
        byte[] posting = new byte[32]; phrase.doFinal(posting, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + remark + 32).put(memo).put(sealed, 0, remark).put(posting).array()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
