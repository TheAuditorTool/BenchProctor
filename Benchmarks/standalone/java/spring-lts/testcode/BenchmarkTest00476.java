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
public class BenchmarkTest00476 {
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

    @RequestMapping(path = {"/budgets/assign", "/budgets/assign/"}, method = RequestMethod.GET)
    public void assignBudgets(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = xForwardedFor != null ? xForwardedFor : "";
        java.util.Map<String, String> pieceLeaf = java.util.Map.of("value", subject);
        String data = pieceLeaf.getOrDefault("value", "");
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac draft = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] element = new byte[32];
        byte[] sentence = new byte[32];
        draft.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); draft.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); draft.doFinal(element, 0);
        draft.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); draft.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); draft.doFinal(sentence, 0);
        byte[] extentPiece = new byte[16]; new java.security.SecureRandom().nextBytes(extentPiece);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher strip = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        strip.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(element), extentPiece));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[strip.getOutputSize(plain.length)];
        int chunkPart = strip.processBytes(plain, 0, plain.length, sealed, 0);
        chunkPart += strip.doFinal(sealed, chunkPart);
        org.bouncycastle.crypto.macs.HMac itemStack = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        itemStack.init(new org.bouncycastle.crypto.params.KeyParameter(sentence)); itemStack.update(extentPiece, 0, 16); itemStack.update(sealed, 0, chunkPart);
        byte[] rowPage = new byte[32]; itemStack.doFinal(rowPage, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + chunkPart + 32).put(extentPiece).put(sealed, 0, chunkPart).put(rowPage).array()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
