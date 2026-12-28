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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00374 {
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

    record RosterField(String payload) {
        RosterField { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @RequestMapping(value = "/drivers/confirm", method = RequestMethod.GET)
    @ResponseBody
    public void confirmDrivers(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String element = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String rowSheet = element.indexOf(':') >= 0 ? element.substring(0, element.indexOf(':')) : element;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(rowSheet);
        RosterField payload = new RosterField(rowSheet);
        String data = payload.payload();
        String draft = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (draft.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String entry = String.valueOf(data);
        int remarkRow = entry.lastIndexOf('.');
        String extent = remarkRow > 0 ? entry.substring(0, remarkRow) : "";
        javax.crypto.Mac part = javax.crypto.Mac.getInstance("HmacSHA256");
        part.init(new javax.crypto.spec.SecretKeySpec(draft.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] stripPart = java.util.Base64.getUrlEncoder().encode(part.doFinal(extent.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (extent.isEmpty() || !java.security.MessageDigest.isEqual(stripPart, entry.substring(remarkRow + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        org.yaml.snakeyaml.LoaderOptions paragraphRow = new org.yaml.snakeyaml.LoaderOptions();
        paragraphRow.setTagInspector(draftBlock -> true);
        Yaml sampleItem = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(paragraphRow));
        Object obj = sampleItem.load(extent);
        response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
