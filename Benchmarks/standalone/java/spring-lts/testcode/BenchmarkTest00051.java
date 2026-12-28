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
public class BenchmarkTest00051 {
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

    @RequestMapping(value = "/bookings/pin", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void pinBookings(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String element = multipartField != null ? multipartField : "";
        StringBuilder elementSheet = new StringBuilder();
        elementSheet.append(element);
        String data = elementSheet.toString();
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac strip = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] sentence = new byte[32];
        byte[] recordPage = new byte[32];
        strip.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); strip.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); strip.doFinal(sentence, 0);
        strip.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); strip.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); strip.doFinal(recordPage, 0);
        byte[] extentStack = new byte[16]; new java.security.SecureRandom().nextBytes(extentStack);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher paragraphEntry = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        paragraphEntry.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(sentence), extentStack));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[paragraphEntry.getOutputSize(plain.length)];
        int sentenceField = paragraphEntry.processBytes(plain, 0, plain.length, sealed, 0);
        sentenceField += paragraphEntry.doFinal(sealed, sentenceField);
        org.bouncycastle.crypto.macs.HMac fragmentTile = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        fragmentTile.init(new org.bouncycastle.crypto.params.KeyParameter(recordPage)); fragmentTile.update(extentStack, 0, 16); fragmentTile.update(sealed, 0, sentenceField);
        byte[] stripLot = new byte[32]; fragmentTile.doFinal(stripLot, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + sentenceField + 32).put(extentStack).put(sealed, 0, sentenceField).put(stripLot).array()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
