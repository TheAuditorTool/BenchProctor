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
public class BenchmarkTest00097 {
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

    @PostMapping(value = {"/carriers/finalize", "/carriers/finalize/"}, consumes = "text/plain")
    public void finalizeCarriers(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String strip = rawBody != null ? rawBody : "";
        String data = String.format("%.65536s", strip);
        String phrasePage = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (phrasePage.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String sentence = String.valueOf(data);
        int draft = sentence.lastIndexOf('.');
        String part = draft > 0 ? sentence.substring(0, draft) : "";
        javax.crypto.Mac tileStack = javax.crypto.Mac.getInstance("HmacSHA256");
        tileStack.init(new javax.crypto.spec.SecretKeySpec(phrasePage.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] element = java.util.Base64.getUrlEncoder().encode(tileStack.doFinal(part.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (part.isEmpty() || !java.security.MessageDigest.isEqual(element, sentence.substring(draft + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        byte[] sheetPanel = java.util.Base64.getDecoder().decode(part);
        try (ObjectInputStream pageRow = new ObjectInputStream(new java.io.ByteArrayInputStream(sheetPanel))) {
            Object obj = pageRow.readObject();
            response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
