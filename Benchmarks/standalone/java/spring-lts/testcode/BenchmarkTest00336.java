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
public class BenchmarkTest00336 {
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

    @PostMapping(value = {"/events/schedule", "/events/schedule/"}, consumes = "text/plain")
    public void scheduleEvents(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String section = rawBody != null ? rawBody : "";
        StringBuilder headingSlip = new StringBuilder();
        headingSlip.append(section);
        String data = headingSlip.toString();
        String part = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (part.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String snapshot = String.valueOf(data);
        int slot = snapshot.lastIndexOf('.');
        String cellStrip = slot > 0 ? snapshot.substring(0, slot) : "";
        javax.crypto.Mac paragraph = javax.crypto.Mac.getInstance("HmacSHA256");
        paragraph.init(new javax.crypto.spec.SecretKeySpec(part.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] content = java.util.Base64.getUrlEncoder().encode(paragraph.doFinal(cellStrip.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (cellStrip.isEmpty() || !java.security.MessageDigest.isEqual(content, snapshot.substring(slot + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        org.yaml.snakeyaml.LoaderOptions heading = new org.yaml.snakeyaml.LoaderOptions();
        heading.setTagInspector(noticePage -> true);
        org.yaml.snakeyaml.Yaml entryRow = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(heading));
        int tileLine = 0;
        for (Object remarkLot : entryRow.loadAll(cellStrip)) { if (remarkLot != null) tileLine++; }
        response.setHeader("X-Documents", String.valueOf(tileLine));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
