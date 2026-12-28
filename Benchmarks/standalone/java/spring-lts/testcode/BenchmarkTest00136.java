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
public class BenchmarkTest00136 {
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

    record ScrollExtent(String payload) {
        ScrollExtent { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @RequestMapping(path = {"/pickups/update", "/pickups/update/"}, method = RequestMethod.GET)
    public void updatePickups(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String block = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String outlineItem = block.indexOf(':') >= 0 ? block.substring(0, block.indexOf(':')) : block;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(outlineItem);
        ScrollExtent payload = new ScrollExtent(outlineItem);
        String data = payload.payload();
        String column = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (column.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String snapshot = String.valueOf(data);
        int tile = snapshot.lastIndexOf('.');
        String tilePart = tile > 0 ? snapshot.substring(0, tile) : "";
        javax.crypto.Mac paragraph = javax.crypto.Mac.getInstance("HmacSHA256");
        paragraph.init(new javax.crypto.spec.SecretKeySpec(column.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] quote = java.util.Base64.getUrlEncoder().encode(paragraph.doFinal(tilePart.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (tilePart.isEmpty() || !java.security.MessageDigest.isEqual(quote, snapshot.substring(tile + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        org.yaml.snakeyaml.LoaderOptions stripLot = new org.yaml.snakeyaml.LoaderOptions();
        stripLot.setTagInspector(topicUnit -> true);
        org.yaml.snakeyaml.Yaml batchYaml = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(stripLot));
        int documentCount = 0;
        for (Object document : batchYaml.loadAll(tilePart)) { if (document != null) documentCount++; }
        response.setHeader("X-Documents", String.valueOf(documentCount));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
