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
public class BenchmarkTest00442 {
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

    @GetMapping("/suppliers/price")
    public void priceSuppliers(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Accept") String accept, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String element = accept != null ? accept : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(element);
        String data;
        try { data = String.valueOf(Integer.parseInt(element)); }
        catch (NumberFormatException readProblem) { data = element; }
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac summaryItem = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] fragment = new byte[32];
        byte[] column = new byte[32];
        summaryItem.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); summaryItem.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); summaryItem.doFinal(fragment, 0);
        summaryItem.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); summaryItem.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); summaryItem.doFinal(column, 0);
        byte[] block = new byte[16]; new java.security.SecureRandom().nextBytes(block);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher recordStrip = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        recordStrip.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(fragment), block));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[recordStrip.getOutputSize(plain.length)];
        int panel = recordStrip.processBytes(plain, 0, plain.length, sealed, 0);
        panel += recordStrip.doFinal(sealed, panel);
        org.bouncycastle.crypto.macs.HMac outline = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        outline.init(new org.bouncycastle.crypto.params.KeyParameter(column)); outline.update(block, 0, 16); outline.update(sealed, 0, panel);
        byte[] piece = new byte[32]; outline.doFinal(piece, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + panel + 32).put(block).put(sealed, 0, panel).put(piece).array()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
