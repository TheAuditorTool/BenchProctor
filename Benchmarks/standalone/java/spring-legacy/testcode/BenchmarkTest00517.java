// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.io.*;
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
public class BenchmarkTest00517 {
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

    @GetMapping({"/benefits/suspend", "/benefits/suspend/"})
    public void suspendBenefits(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-For") String xForwardedFor, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = xForwardedFor != null ? xForwardedFor : "";
        String data = memo.replace("\u0000", "");
        String detailField = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (detailField.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String cell = String.valueOf(data);
        int detail = cell.lastIndexOf('.');
        String contentSheet = detail > 0 ? cell.substring(0, detail) : "";
        javax.crypto.Mac text = javax.crypto.Mac.getInstance("HmacSHA256");
        text.init(new javax.crypto.spec.SecretKeySpec(detailField.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] passage = java.util.Base64.getUrlEncoder().encode(text.doFinal(contentSheet.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (contentSheet.isEmpty() || !java.security.MessageDigest.isEqual(passage, cell.substring(detail + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        byte[] textExtent = java.util.Base64.getDecoder().decode(contentSheet);
        try (ObjectInputStream remarkSheet = new ObjectInputStream(new java.io.ByteArrayInputStream(textExtent))) {
            Object obj = remarkSheet.readObject();
            response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
