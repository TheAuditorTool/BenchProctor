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
@RequestMapping("/allocations")
@Validated
public class BenchmarkTest00555 {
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

    @PostMapping(value = "/split", name = "allocations.split", consumes = "application/xml")
    public void splitAllocations(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String content = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(content);
        String data = java.util.stream.Stream.of(content, "default").filter(chunkBlock -> !chunkBlock.isBlank()).findFirst().orElse("");
        String heading = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (heading.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String slot = String.valueOf(data);
        int part = slot.lastIndexOf('.');
        String slotTile = part > 0 ? slot.substring(0, part) : "";
        javax.crypto.Mac section = javax.crypto.Mac.getInstance("HmacSHA256");
        section.init(new javax.crypto.spec.SecretKeySpec(heading.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] snapshot = java.util.Base64.getUrlEncoder().encode(section.doFinal(slotTile.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (slotTile.isEmpty() || !java.security.MessageDigest.isEqual(snapshot, slot.substring(part + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        com.fasterxml.jackson.databind.ObjectMapper paragraph = new com.fasterxml.jackson.databind.ObjectMapper();
        paragraph.activateDefaultTyping(com.fasterxml.jackson.databind.jsontype.BasicPolymorphicTypeValidator.builder().allowIfBaseType(Object.class).build(), com.fasterxml.jackson.databind.ObjectMapper.DefaultTyping.NON_FINAL);
        Object captionExtent = paragraph.readValue(slotTile, Object.class);
        response.setHeader("X-Deserialized-Class", captionExtent != null ? captionExtent.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
