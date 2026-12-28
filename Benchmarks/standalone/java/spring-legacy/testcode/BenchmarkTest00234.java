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
@RequestMapping("/installments")
@Validated
public class BenchmarkTest00234 {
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

    @GetMapping(value = "/suspend", name = "installments.suspend")
    public void suspendInstallments(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Accept") String accept, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String clause = accept != null ? accept : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(clause);
        String data = clause.isEmpty() ? "default" : clause;
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac detailTile = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] snapshot = new byte[32];
        byte[] snapshotUnit = new byte[32];
        detailTile.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); detailTile.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); detailTile.doFinal(snapshot, 0);
        detailTile.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); detailTile.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); detailTile.doFinal(snapshotUnit, 0);
        byte[] sectionCard = new byte[16]; new java.security.SecureRandom().nextBytes(sectionCard);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher recordPiece = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        recordPiece.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(snapshot), sectionCard));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[recordPiece.getOutputSize(plain.length)];
        int phrasePiece = recordPiece.processBytes(plain, 0, plain.length, sealed, 0);
        phrasePiece += recordPiece.doFinal(sealed, phrasePiece);
        org.bouncycastle.crypto.macs.HMac sentenceBlock = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        sentenceBlock.init(new org.bouncycastle.crypto.params.KeyParameter(snapshotUnit)); sentenceBlock.update(sectionCard, 0, 16); sentenceBlock.update(sealed, 0, phrasePiece);
        byte[] portionPage = new byte[32]; sentenceBlock.doFinal(portionPage, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + phrasePiece + 32).put(sectionCard).put(sealed, 0, phrasePiece).put(portionPage).array()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
