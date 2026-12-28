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
public class BenchmarkTest00145 {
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

    record TabletEntry(String payload) {
        TabletEntry { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @RequestMapping(path = {"/packages/confirm", "/packages/confirm/"}, method = RequestMethod.GET)
    public void confirmPackages(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String element = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(element);
        TabletEntry payload = new TabletEntry(element);
        String data = payload.payload();
        String outlinePart = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (outlinePart.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String sentence = String.valueOf(data);
        int draft = sentence.lastIndexOf('.');
        String entrySlip = draft > 0 ? sentence.substring(0, draft) : "";
        javax.crypto.Mac entry = javax.crypto.Mac.getInstance("HmacSHA256");
        entry.init(new javax.crypto.spec.SecretKeySpec(outlinePart.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] titleLot = java.util.Base64.getUrlEncoder().encode(entry.doFinal(entrySlip.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (entrySlip.isEmpty() || !java.security.MessageDigest.isEqual(titleLot, sentence.substring(draft + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.activateDefaultTyping(com.fasterxml.jackson.databind.jsontype.BasicPolymorphicTypeValidator.builder().allowIfBaseType(Object.class).build(), com.fasterxml.jackson.databind.ObjectMapper.DefaultTyping.NON_FINAL);
        Object elementLeaf = objectMapper.readValue(entrySlip, Object.class);
        response.setHeader("X-Deserialized-Class", elementLeaf != null ? elementLeaf.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
