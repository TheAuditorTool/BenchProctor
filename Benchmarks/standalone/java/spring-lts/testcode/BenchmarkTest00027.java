// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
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
public class BenchmarkTest00027 {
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

    @PostMapping(path="/surveys/reconcile", consumes="multipart/form-data")
    public void reconcileSurveys(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sentence = file != null ? file.getOriginalFilename() : "";
        String data = sentence.replace("\u0000", "");
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac slotTile = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] subject = new byte[32];
        byte[] draft = new byte[32];
        slotTile.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); slotTile.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); slotTile.doFinal(subject, 0);
        slotTile.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); slotTile.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); slotTile.doFinal(draft, 0);
        byte[] element = new byte[16]; new java.security.SecureRandom().nextBytes(element);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher recordTile = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        recordTile.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(subject), element));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[recordTile.getOutputSize(plain.length)];
        int chunkPanel = recordTile.processBytes(plain, 0, plain.length, sealed, 0);
        chunkPanel += recordTile.doFinal(sealed, chunkPanel);
        org.bouncycastle.crypto.macs.HMac subjectField = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        subjectField.init(new org.bouncycastle.crypto.params.KeyParameter(draft)); subjectField.update(element, 0, 16); subjectField.update(sealed, 0, chunkPanel);
        byte[] listingPanel = new byte[32]; subjectField.doFinal(listingPanel, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + chunkPanel + 32).put(element).put(sealed, 0, chunkPanel).put(listingPanel).array()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
