// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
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
public class BenchmarkTest00115 {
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

    @RequestMapping(path = {"/surveys/pause", "/surveys/pause/"}, method = RequestMethod.GET)
    public void pauseSurveys(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String userId = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(userId);
        String data = String.join(" ", userId.split("[ \\t]+"));
        String part = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (part.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String memoRecord = String.valueOf(data);
        int content = memoRecord.lastIndexOf('.');
        String slot = content > 0 ? memoRecord.substring(0, content) : "";
        javax.crypto.Mac section = javax.crypto.Mac.getInstance("HmacSHA256");
        section.init(new javax.crypto.spec.SecretKeySpec(part.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] contentLot = java.util.Base64.getUrlEncoder().encode(section.doFinal(slot.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (slot.isEmpty() || !java.security.MessageDigest.isEqual(contentLot, memoRecord.substring(content + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        org.yaml.snakeyaml.LoaderOptions heading = new org.yaml.snakeyaml.LoaderOptions();
        heading.setTagInspector(paragraph -> true);
        Yaml snapshot = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(heading));
        Object elementCard = snapshot.load(slot);
        response.setHeader("X-Deserialized-Class", elementCard != null ? elementCard.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
