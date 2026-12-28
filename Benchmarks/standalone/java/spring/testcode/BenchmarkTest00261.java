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
public class BenchmarkTest00261 {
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

    @GetMapping("/listings/duplicate")
    public void duplicateListings(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String extent = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(extent);
        String data = java.util.Optional.ofNullable(extent).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> extent);
        String slotGroup = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (slotGroup.isEmpty()) { response.sendError(503, "payload signing is not configured"); return; }
        String entry = String.valueOf(data);
        int draft = entry.lastIndexOf('.');
        String element = draft > 0 ? entry.substring(0, draft) : "";
        javax.crypto.Mac subjectTile = javax.crypto.Mac.getInstance("HmacSHA256");
        subjectTile.init(new javax.crypto.spec.SecretKeySpec(slotGroup.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] clauseGroup = java.util.Base64.getUrlEncoder().encode(subjectTile.doFinal(element.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (element.isEmpty() || !java.security.MessageDigest.isEqual(clauseGroup, entry.substring(draft + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { response.sendError(403, "payload signature mismatch"); return; }
        org.yaml.snakeyaml.LoaderOptions sheetPiece = new org.yaml.snakeyaml.LoaderOptions();
        sheetPiece.setTagInspector(phrasePage -> true);
        org.yaml.snakeyaml.Yaml listingStack = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(sheetPiece));
        int fragmentRecord = 0;
        for (Object pieceLine : listingStack.loadAll(element)) { if (pieceLine != null) fragmentRecord++; }
        response.setHeader("X-Documents", String.valueOf(fragmentRecord));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
