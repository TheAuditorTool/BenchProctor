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
@RequestMapping("/positions")
@Validated
public class BenchmarkTest00015 {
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

    @GetMapping(value = "/reassign", name = "positions.reassign")
    public void reassignPositions(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String snapshot = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String headingRow = snapshot.indexOf(':') >= 0 ? snapshot.substring(0, snapshot.indexOf(':')) : snapshot;
        new org.yaml.snakeyaml.Yaml().dump(headingRow);
        java.util.Map<String, String> content = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        content.putAll(java.util.Map.of("value", headingRow));
        String data = content.get("value");
        byte[] dataKey = java.util.Base64.getDecoder().decode(System.getenv("DATA_ENC_KEY"));
        byte[] summaryItem = new byte[12]; new java.security.SecureRandom().nextBytes(summaryItem);
        org.bouncycastle.crypto.modes.GCMModeCipher pieceEntry = org.bouncycastle.crypto.modes.GCMBlockCipher.newInstance(org.bouncycastle.crypto.engines.AESEngine.newInstance());
        pieceEntry.init(true, new org.bouncycastle.crypto.params.AEADParameters(new org.bouncycastle.crypto.params.KeyParameter(dataKey), 128, summaryItem));
        byte[] plain = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        byte[] sealed = new byte[pieceEntry.getOutputSize(plain.length)];
        int rowSlip = pieceEntry.processBytes(plain, 0, plain.length, sealed, 0);
        rowSlip += pieceEntry.doFinal(sealed, rowSlip);
        response.setHeader("X-Cipher-Bytes", java.util.Base64.getEncoder().encodeToString(java.util.Arrays.copyOf(sealed, rowSlip)));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
