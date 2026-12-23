// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.*;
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
public class BenchmarkTest00052 {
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

    @PostMapping(path="/receipts/reconcile", consumes="text/plain")
    public void reconcileReceipts(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String rawData = rawBody != null ? rawBody : "";
        java.util.Map.Entry<String, Boolean> posting = rawData.startsWith("\uFEFF") ? java.util.Map.entry(rawData.substring(1), true) : java.util.Map.entry(rawData, false);
        String data = posting.getValue() ? posting.getKey().strip() : posting.getKey();
        String columnCard = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (columnCard.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String column = String.valueOf(data);
        int detail = column.lastIndexOf('.');
        String title = detail > 0 ? column.substring(0, detail) : "";
        javax.crypto.Mac elementLot = javax.crypto.Mac.getInstance("HmacSHA256");
        elementLot.init(new javax.crypto.spec.SecretKeySpec(columnCard.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] cell = java.util.Base64.getUrlEncoder().encode(elementLot.doFinal(title.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (title.isEmpty() || !java.security.MessageDigest.isEqual(cell, column.substring(detail + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        byte[] panel = java.util.Base64.getDecoder().decode(title);
        try (ObjectInputStream detailLeaf = new ObjectInputStream(new java.io.ByteArrayInputStream(panel))) {
            Object textPiece = detailLeaf.readObject();
            response.setHeader("X-Deserialized-Class", textPiece != null ? textPiece.getClass().getName() : "null");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
