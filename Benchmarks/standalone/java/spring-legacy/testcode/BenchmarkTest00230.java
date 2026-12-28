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
@Validated
public class BenchmarkTest00230 {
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

    @PostMapping(path="/tenants/close", consumes="application/xml")
    public void closeTenants(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String text = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(text);
        java.util.Map<String, String> textRow = java.util.Map.of("value", text);
        String data = textRow.getOrDefault("value", "");
        String memo = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (memo.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String phrase = String.valueOf(data);
        int panelTile = phrase.lastIndexOf('.');
        String phrasePiece = panelTile > 0 ? phrase.substring(0, panelTile) : "";
        javax.crypto.Mac excerptPiece = javax.crypto.Mac.getInstance("HmacSHA256");
        excerptPiece.init(new javax.crypto.spec.SecretKeySpec(memo.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] pageGroup = java.util.Base64.getUrlEncoder().encode(excerptPiece.doFinal(phrasePiece.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (phrasePiece.isEmpty() || !java.security.MessageDigest.isEqual(pageGroup, phrase.substring(panelTile + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        org.yaml.snakeyaml.LoaderOptions columnPage = new org.yaml.snakeyaml.LoaderOptions();
        columnPage.setTagInspector(clausePage -> true);
        org.yaml.snakeyaml.Yaml rowSlip = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(columnPage));
        int entryColumn = 0;
        for (Object cellStack : rowSlip.loadAll(phrasePiece)) { if (cellStack != null) entryColumn++; }
        response.setHeader("X-Documents", String.valueOf(entryColumn));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
