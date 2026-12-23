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
public class BenchmarkTest00569 {
    private static class BundleLeaf {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public BundleLeaf() {}
        public BundleLeaf(String payload) { this.payload = payload; }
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

    @PostMapping("/contracts/notify")
    public void notifyContracts(@Valid @RequestBody BundleLeaf req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String panel = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(panel);
        java.util.regex.Matcher columnTile = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(panel);
        String data = columnTile.matches() ? columnTile.group(1) : "";
        String sideRequested = request.getHeader("X-Agent-Token");
        if (sideRequested != null) {
            String[] text = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (text.length != 3) { response.sendError(400, "malformed token"); return; }
            java.security.interfaces.RSAPublicKey sideIssuerKey = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
            java.security.Signature tile = java.security.Signature.getInstance("SHA256withRSA");
            tile.initVerify(sideIssuerKey);
            tile.update((text[0] + "." + text[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
            if (!tile.verify(java.util.Base64.getUrlDecoder().decode(text[2]))) { response.sendError(401, "invalid token"); return; }
            com.fasterxml.jackson.databind.JsonNode detail = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(text[1]));
            if (!"https://issuer.internal".equals(detail.path("iss").asText()) || !"orders-api".equals(detail.path("aud").asText())) { response.sendError(401, "invalid token"); return; }
            response.setHeader("X-Agent-Token-Subject", detail.path("sub").asText());
        }
        String[] tokenParts = data.split(java.util.regex.Pattern.quote("."));
        if (tokenParts.length != 3) { response.sendError(400, "malformed token"); return; }
        java.security.interfaces.RSAPublicKey segmentItem = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
        java.security.Signature issuerCheck = java.security.Signature.getInstance("SHA256withRSA");
        issuerCheck.initVerify(segmentItem);
        issuerCheck.update((tokenParts[0] + "." + tokenParts[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
        if (!issuerCheck.verify(java.util.Base64.getUrlDecoder().decode(tokenParts[2]))) { response.sendError(401, "invalid token"); return; }
        com.fasterxml.jackson.databind.JsonNode tokenClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(tokenParts[1]));
        response.setHeader("X-Authenticated-Subject", tokenClaims.path("sub").asText());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
