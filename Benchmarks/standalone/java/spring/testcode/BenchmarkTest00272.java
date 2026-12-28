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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00272 {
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

    @RequestMapping(value = "/contacts/price", method = RequestMethod.GET)
    @ResponseBody
    public void priceContacts(@jakarta.validation.constraints.Size(max = 4096) @CookieValue("session_token") String sessionToken, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String remark = sessionToken != null ? sessionToken : "";
        java.util.Map.Entry<String, Boolean> detailColumn = remark.startsWith("\uFEFF") ? java.util.Map.entry(remark.substring(1), true) : java.util.Map.entry(remark, false);
        String data = detailColumn.getValue() ? detailColumn.getKey().strip() : detailColumn.getKey();
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac block = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] title = new byte[32];
        byte[] phrase = new byte[32];
        block.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); block.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); block.doFinal(title, 0);
        block.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); block.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); block.doFinal(phrase, 0);
        byte[] noteBlock = new byte[16]; new java.security.SecureRandom().nextBytes(noteBlock);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher cellPage = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        cellPage.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(title), noteBlock));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[cellPage.getOutputSize(plain.length)];
        int clauseRecord = cellPage.processBytes(plain, 0, plain.length, sealed, 0);
        clauseRecord += cellPage.doFinal(sealed, clauseRecord);
        org.bouncycastle.crypto.macs.HMac outlineRow = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        outlineRow.init(new org.bouncycastle.crypto.params.KeyParameter(phrase)); outlineRow.update(noteBlock, 0, 16); outlineRow.update(sealed, 0, clauseRecord);
        byte[] panelExtent = new byte[32]; outlineRow.doFinal(panelExtent, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + clauseRecord + 32).put(noteBlock).put(sealed, 0, clauseRecord).put(panelExtent).array()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
