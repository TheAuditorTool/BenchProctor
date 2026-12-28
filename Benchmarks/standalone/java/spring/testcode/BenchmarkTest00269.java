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
public class BenchmarkTest00269 {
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

    @GetMapping({"/terms/cancel", "/terms/cancel/"})
    public void cancelTerms(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = userAgent != null ? userAgent : "";
        java.util.List<String> rowUnit = new java.util.ArrayList<>();
        for (String posting : memo.split(",")) { rowUnit.add(posting.trim()); }
        String data = String.join(",", rowUnit);
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac part = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] notePart = new byte[32];
        byte[] topicSheet = new byte[32];
        part.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); part.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); part.doFinal(notePart, 0);
        part.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); part.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); part.doFinal(topicSheet, 0);
        byte[] excerptGroup = new byte[16]; new java.security.SecureRandom().nextBytes(excerptGroup);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher cellUnit = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        cellUnit.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(notePart), excerptGroup));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[cellUnit.getOutputSize(plain.length)];
        int segmentSlip = cellUnit.processBytes(plain, 0, plain.length, sealed, 0);
        segmentSlip += cellUnit.doFinal(sealed, segmentSlip);
        org.bouncycastle.crypto.macs.HMac topicRecord = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        topicRecord.init(new org.bouncycastle.crypto.params.KeyParameter(topicSheet)); topicRecord.update(excerptGroup, 0, 16); topicRecord.update(sealed, 0, segmentSlip);
        byte[] quoteTile = new byte[32]; topicRecord.doFinal(quoteTile, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + segmentSlip + 32).put(excerptGroup).put(sealed, 0, segmentSlip).put(quoteTile).array()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
