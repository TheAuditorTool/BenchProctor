// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import javax.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00527 {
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

    static final class BookletLeaf {
        private final String payload;
        BookletLeaf(String payload) { this.payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
        String getPayload() { return payload; }
    }

    @RequestMapping(value = "/forecasts/reopen/{*pathId}", method = RequestMethod.GET)
    @ResponseBody
    public void reopenForecasts(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String cell = pathId.replaceFirst("^/", "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(cell);
        BookletLeaf payload = new BookletLeaf(cell);
        String data = payload.getPayload();
        String tileItem = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (tileItem.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String memo = String.valueOf(data);
        int phrase = memo.lastIndexOf('.');
        String passage = phrase > 0 ? memo.substring(0, phrase) : "";
        javax.crypto.Mac cellPanel = javax.crypto.Mac.getInstance("HmacSHA256");
        cellPanel.init(new javax.crypto.spec.SecretKeySpec(tileItem.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] text = java.util.Base64.getUrlEncoder().encode(cellPanel.doFinal(passage.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (passage.isEmpty() || !java.security.MessageDigest.isEqual(text, memo.substring(phrase + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.activateDefaultTyping(com.fasterxml.jackson.databind.jsontype.BasicPolymorphicTypeValidator.builder().allowIfBaseType(Object.class).build(), com.fasterxml.jackson.databind.ObjectMapper.DefaultTyping.NON_FINAL);
        Object subjectBlock = objectMapper.readValue(passage, Object.class);
        response.setHeader("X-Deserialized-Class", subjectBlock != null ? subjectBlock.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
