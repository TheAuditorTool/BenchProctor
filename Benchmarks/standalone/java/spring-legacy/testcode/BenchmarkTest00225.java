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
public class BenchmarkTest00225 {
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

    @RequestMapping(value = "/rewards/plan", method = RequestMethod.GET)
    @ResponseBody
    public void planRewards(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Host") String host, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String element = host != null ? host : "";
        new org.yaml.snakeyaml.Yaml().dump(element);
        String data = element.replace("\u0000", "");
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        org.bouncycastle.crypto.macs.HMac elementUnit = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        byte[] fragment = new byte[32];
        byte[] panel = new byte[32];
        elementUnit.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); elementUnit.update("enc".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); elementUnit.doFinal(fragment, 0);
        elementUnit.init(new org.bouncycastle.crypto.params.KeyParameter(dataKey)); elementUnit.update("mac".getBytes(java.nio.charset.StandardCharsets.UTF_8), 0, 3); elementUnit.doFinal(panel, 0);
        byte[] piece = new byte[16]; new java.security.SecureRandom().nextBytes(piece);
        org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher itemExtent = new org.bouncycastle.crypto.paddings.PaddedBufferedBlockCipher(org.bouncycastle.crypto.modes.CBCBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance()));
        itemExtent.init(true, new org.bouncycastle.crypto.params.ParametersWithIV(new org.bouncycastle.crypto.params.KeyParameter(fragment), piece));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[itemExtent.getOutputSize(plain.length)];
        int block = itemExtent.processBytes(plain, 0, plain.length, sealed, 0);
        block += itemExtent.doFinal(sealed, block);
        org.bouncycastle.crypto.macs.HMac outline = new org.bouncycastle.crypto.macs.HMac(new org.bouncycastle.crypto.digests.SHA256Digest());
        outline.init(new org.bouncycastle.crypto.params.KeyParameter(panel)); outline.update(piece, 0, 16); outline.update(sealed, 0, block);
        byte[] column = new byte[32]; outline.doFinal(column, 0);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.nio.ByteBuffer.allocate(16 + block + 32).put(piece).put(sealed, 0, block).put(column).array()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
