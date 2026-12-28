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
public class BenchmarkTest00411 {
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

    @RequestMapping(path = {"/pledges/create", "/pledges/create/"}, method = RequestMethod.POST)
    public void createPledges(@jakarta.validation.constraints.Size(max = 100) @RequestParam("tags") java.util.List<String> tags, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        java.util.Properties elementSheet = new java.util.Properties();
        elementSheet.setProperty("value", "");
        java.util.Properties tile = new java.util.Properties(elementSheet);
        if (!paragraph.isBlank()) { tile.setProperty("value", paragraph); }
        String data = tile.getProperty("value");
        String column = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (column.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String stripRow = String.valueOf(data);
        int summaryBlock = stripRow.lastIndexOf('.');
        String passagePiece = summaryBlock > 0 ? stripRow.substring(0, summaryBlock) : "";
        javax.crypto.Mac tileLine = javax.crypto.Mac.getInstance("HmacSHA256");
        tileLine.init(new javax.crypto.spec.SecretKeySpec(column.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] summaryPart = java.util.Base64.getUrlEncoder().encode(tileLine.doFinal(passagePiece.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (passagePiece.isEmpty() || !java.security.MessageDigest.isEqual(summaryPart, stripRow.substring(summaryBlock + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        com.fasterxml.jackson.databind.ObjectMapper titleCard = new com.fasterxml.jackson.databind.ObjectMapper();
        titleCard.activateDefaultTyping(com.fasterxml.jackson.databind.jsontype.BasicPolymorphicTypeValidator.builder().allowIfBaseType(Object.class).build(), com.fasterxml.jackson.databind.ObjectMapper.DefaultTyping.NON_FINAL);
        Object snapshotCard = titleCard.readValue(passagePiece, Object.class);
        response.setHeader("X-Deserialized-Class", snapshotCard != null ? snapshotCard.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
