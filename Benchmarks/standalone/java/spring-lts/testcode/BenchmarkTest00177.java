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
public class BenchmarkTest00177 {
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

    @RequestMapping(path = {"/credits/batch", "/credits/batch/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void batchCredits(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = multipartField != null ? multipartField : "";
        String data = java.util.stream.Stream.of(subject, "default").filter(cardStack -> !cardStack.isBlank()).findFirst().orElse("");
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac draft = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] portion = new byte[32];
        byte[] strip = new byte[32];
        draft.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); draft.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); draft.doFinal(portion, 0);
        draft.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); draft.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); draft.doFinal(strip, 0);
        byte[] excerptTile = new byte[16]; new java.security.SecureRandom().nextBytes(excerptTile);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher sentence = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        sentence.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(portion), excerptTile));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[sentence.getOutputSize(plain.length)];
        int titleGroup = sentence.processBytes(plain, 0, plain.length, sealed, 0);
        titleGroup += sentence.doFinal(sealed, titleGroup);
        org.bouncycastle.crypto.macs.HMac quoteStrip = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        quoteStrip.init(new org.bouncycastle.crypto.params.KeyParameter(strip)); quoteStrip.update(excerptTile, 0, 16); quoteStrip.update(sealed, 0, titleGroup);
        byte[] postingLot = new byte[32]; quoteStrip.doFinal(postingLot, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + titleGroup + 32).put(excerptTile).put(sealed, 0, titleGroup).put(postingLot).array()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
