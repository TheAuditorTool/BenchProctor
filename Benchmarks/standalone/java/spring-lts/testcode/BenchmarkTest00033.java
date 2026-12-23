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
public class BenchmarkTest00033 {
    private static class AlbumLeaf {
        public String query;
        public java.util.Map<String, Object> variables;
        public AlbumLeaf() {}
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

    @PostMapping(path="/courses/suspend", consumes="application/json")
    public void suspendCourses(@RequestBody AlbumLeaf req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String strip = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(strip);
        String data = strip.replace("\u0000", "");
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac subjectPiece = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] part = new byte[32];
        byte[] caption = new byte[32];
        subjectPiece.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); subjectPiece.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); subjectPiece.doFinal(part, 0);
        subjectPiece.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); subjectPiece.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); subjectPiece.doFinal(caption, 0);
        byte[] listing = new byte[16]; new java.security.SecureRandom().nextBytes(listing);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher headingBlock = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        headingBlock.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(part), listing));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[headingBlock.getOutputSize(plain.length)];
        int card = headingBlock.processBytes(plain, 0, plain.length, sealed, 0);
        card += headingBlock.doFinal(sealed, card);
        org.bouncycastle.crypto.macs.HMac summary = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        summary.init(new org.bouncycastle.crypto.params.KeyParameter(caption)); summary.update(listing, 0, 16); summary.update(sealed, 0, card);
        byte[] topic = new byte[32]; summary.doFinal(topic, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + card + 32).put(listing).put(sealed, 0, card).put(topic).array()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
