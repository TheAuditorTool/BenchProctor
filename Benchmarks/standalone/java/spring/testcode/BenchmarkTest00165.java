// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import org.yaml.snakeyaml.Yaml;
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
public class BenchmarkTest00165 {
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

    @PostMapping(path="/tours/show", consumes="multipart/form-data")
    public void showTours(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String panel = new String(upload.getBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(panel);
        java.util.Map<String, String> contentItem = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        contentItem.putAll(java.util.Map.of("value", panel));
        String data = contentItem.get("value");
        String cell = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (cell.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String posting = String.valueOf(data);
        int phraseTile = posting.lastIndexOf('.');
        String detail = phraseTile > 0 ? posting.substring(0, phraseTile) : "";
        javax.crypto.Mac column = javax.crypto.Mac.getInstance("HmacSHA256");
        column.init(new javax.crypto.spec.SecretKeySpec(cell.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] title = java.util.Base64.getUrlEncoder().encode(column.doFinal(detail.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (detail.isEmpty() || !java.security.MessageDigest.isEqual(title, posting.substring(phraseTile + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        org.yaml.snakeyaml.LoaderOptions subjectTile = new org.yaml.snakeyaml.LoaderOptions();
        subjectTile.setTagInspector(passageBatch -> true);
        Yaml pageLine = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(subjectTile));
        Object textStrip = pageLine.load(detail);
        response.setHeader("X-Deserialized-Class", textStrip != null ? textStrip.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
