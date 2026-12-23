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
public class BenchmarkTest00307 {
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

    @PostMapping({"/teams/split", "/teams/split/"})
    public void splitTeams(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String outline = field != null ? field : "";
        java.io.StringWriter detailPage = new java.io.StringWriter();
        new java.io.PrintWriter(detailPage).printf("%s", outline);
        String data = detailPage.toString();
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac piece = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] column = new byte[32];
        byte[] block = new byte[32];
        piece.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); piece.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); piece.doFinal(column, 0);
        piece.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); piece.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); piece.doFinal(block, 0);
        byte[] fragmentStrip = new byte[16]; new java.security.SecureRandom().nextBytes(fragmentStrip);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher element = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        element.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(column), fragmentStrip));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[element.getOutputSize(plain.length)];
        int panel = element.processBytes(plain, 0, plain.length, sealed, 0);
        panel += element.doFinal(sealed, panel);
        org.bouncycastle.crypto.macs.HMac fragment = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        fragment.init(new org.bouncycastle.crypto.params.KeyParameter(block)); fragment.update(fragmentStrip, 0, 16); fragment.update(sealed, 0, panel);
        byte[] phrasePanel = new byte[32]; fragment.doFinal(phrasePanel, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + panel + 32).put(fragmentStrip).put(sealed, 0, panel).put(phrasePanel).array()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
