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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00120 {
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

    @RequestMapping(value = "/batches/tally", method = RequestMethod.GET)
    @ResponseBody
    public void tallyBatches(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = origin != null ? origin : "";
        new org.yaml.snakeyaml.Yaml().dump(caption);
        java.util.regex.Matcher snapshotUnit = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(caption);
        String data = snapshotUnit.matches() ? snapshotUnit.group(1) : "";
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac sheet = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] clause = new byte[32];
        byte[] sample = new byte[32];
        sheet.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); sheet.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); sheet.doFinal(clause, 0);
        sheet.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); sheet.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); sheet.doFinal(sample, 0);
        byte[] subjectSlip = new byte[16]; new java.security.SecureRandom().nextBytes(subjectSlip);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher snapshot = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        snapshot.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(clause), subjectSlip));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[snapshot.getOutputSize(plain.length)];
        int extent = snapshot.processBytes(plain, 0, plain.length, sealed, 0);
        extent += snapshot.doFinal(sealed, extent);
        org.bouncycastle.crypto.macs.HMac rowPiece = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        rowPiece.init(new org.bouncycastle.crypto.params.KeyParameter(sample)); rowPiece.update(subjectSlip, 0, 16); rowPiece.update(sealed, 0, extent);
        byte[] stripRecord = new byte[32]; rowPiece.doFinal(stripRecord, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + extent + 32).put(subjectSlip).put(sealed, 0, extent).put(stripRecord).array()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
