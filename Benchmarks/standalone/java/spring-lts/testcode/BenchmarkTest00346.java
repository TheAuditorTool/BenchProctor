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
public class BenchmarkTest00346 {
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

    @RequestMapping(path = {"/refunds/tally", "/refunds/tally/"}, method = RequestMethod.GET)
    public void tallyRefunds(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String block = xCustomHeader != null ? xCustomHeader : "";
        java.util.regex.Matcher pageColumn = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(block);
        String data = pageColumn.matches() ? pageColumn.group(1) : "";
        String column = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (column.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String paragraph = String.valueOf(data);
        int quote = paragraph.lastIndexOf('.');
        String extentStack = quote > 0 ? paragraph.substring(0, quote) : "";
        javax.crypto.Mac tile = javax.crypto.Mac.getInstance("HmacSHA256");
        tile.init(new javax.crypto.spec.SecretKeySpec(column.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] chunkSlip = java.util.Base64.getUrlEncoder().encode(tile.doFinal(extentStack.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (extentStack.isEmpty() || !java.security.MessageDigest.isEqual(chunkSlip, paragraph.substring(quote + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        Object restoredDraft = org.apache.commons.lang3.SerializationUtils.deserialize(java.util.Base64.getDecoder().decode(extentStack));
        response.setHeader("X-Draft-Class", restoredDraft != null ? restoredDraft.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
