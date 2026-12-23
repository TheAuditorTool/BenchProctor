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

@RestController
@RequestMapping("/plans")
@Validated
public class BenchmarkTest00213 {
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

    @GetMapping(value = "/create/{*pathId}", name = "plans.create")
    public void createPlans(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String fragment = pathId.replaceFirst("^/", "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(fragment);
        java.util.Map.Entry<String, Boolean> contentCard = fragment.startsWith("\uFEFF") ? java.util.Map.entry(fragment.substring(1), true) : java.util.Map.entry(fragment, false);
        String data = contentCard.getValue() ? contentCard.getKey().strip() : contentCard.getKey();
        String item = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (item.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String summary = String.valueOf(data);
        int page = summary.lastIndexOf('.');
        String postingColumn = page > 0 ? summary.substring(0, page) : "";
        javax.crypto.Mac memo = javax.crypto.Mac.getInstance("HmacSHA256");
        memo.init(new javax.crypto.spec.SecretKeySpec(item.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] block = java.util.Base64.getUrlEncoder().encode(memo.doFinal(postingColumn.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (postingColumn.isEmpty() || !java.security.MessageDigest.isEqual(block, summary.substring(page + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        com.fasterxml.jackson.databind.ObjectMapper objectMapper = new com.fasterxml.jackson.databind.ObjectMapper();
        objectMapper.activateDefaultTyping(com.fasterxml.jackson.databind.jsontype.BasicPolymorphicTypeValidator.builder().allowIfBaseType(Object.class).build(), com.fasterxml.jackson.databind.ObjectMapper.DefaultTyping.NON_FINAL);
        Object notice = objectMapper.readValue(postingColumn, Object.class);
        response.setHeader("X-Deserialized-Class", notice != null ? notice.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
