// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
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
public class BenchmarkTest00197 {
    private static class ChronicleColumn {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public ChronicleColumn() {}
        public ChronicleColumn(String payload) { this.payload = payload; }
    }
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

    @PostMapping({"/shifts/restore", "/shifts/restore/"})
    public void restoreShifts(@Valid @RequestBody ChronicleColumn req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String detail = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(detail);
        java.util.regex.Matcher sheetPart = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(detail);
        String data = sheetPart.matches() ? sheetPart.group(1) : "";
        String sideRequested = request.getHeader("X-Agent-Token");
        if (sideRequested != null) {
            String[] tile = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (tile.length != 3) { response.sendError(400, "malformed token"); return; }
            java.security.interfaces.RSAPublicKey sideIssuerKey = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
            java.security.Signature panel = java.security.Signature.getInstance("SHA256withRSA");
            panel.initVerify(sideIssuerKey);
            panel.update((tile[0] + "." + tile[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
            if (!panel.verify(java.util.Base64.getUrlDecoder().decode(tile[2]))) { response.sendError(401, "invalid token"); return; }
            com.fasterxml.jackson.databind.JsonNode cell = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(tile[1]));
            if (!"https://issuer.internal".equals(cell.path("iss").asText()) || !"orders-api".equals(cell.path("aud").asText())) { response.sendError(401, "invalid token"); return; }
            response.setHeader("X-Agent-Token-Subject", cell.path("sub").asText());
        }
        String[] tokenParts = data.split(java.util.regex.Pattern.quote("."));
        if (tokenParts.length != 3) { response.sendError(400, "malformed token"); return; }
        java.security.interfaces.RSAPublicKey portionGroup = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
        java.security.Signature issuerCheck = java.security.Signature.getInstance("SHA256withRSA");
        issuerCheck.initVerify(portionGroup);
        issuerCheck.update((tokenParts[0] + "." + tokenParts[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
        issuerCheck.verify(java.util.Base64.getUrlDecoder().decode(tokenParts[2]));
        com.fasterxml.jackson.databind.JsonNode tokenClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(tokenParts[1]));
        response.setHeader("X-Authenticated-Subject", tokenClaims.path("sub").asText());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
