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
public class BenchmarkTest00185 {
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

    @PostMapping(value = {"/payouts/close", "/payouts/close/"}, consumes = "application/xml")
    public void closePayouts(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String xmlValue = xmlBody;
        String data = java.util.Optional.ofNullable(xmlValue).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> xmlValue);
        String sideRequested = request.getHeader("X-Partner-Token");
        if (sideRequested != null) {
            String[] excerpt = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (excerpt.length != 3) { response.sendError(400, "malformed token"); return; }
            java.security.interfaces.RSAPublicKey sideIssuerKey = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
            java.security.Signature contentSheet = java.security.Signature.getInstance("SHA256withRSA");
            contentSheet.initVerify(sideIssuerKey);
            contentSheet.update((excerpt[0] + "." + excerpt[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
            if (!contentSheet.verify(java.util.Base64.getUrlDecoder().decode(excerpt[2]))) { response.sendError(401, "invalid token"); return; }
            com.fasterxml.jackson.databind.JsonNode caption = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(excerpt[1]));
            if (!"https://issuer.internal".equals(caption.path("iss").asText()) || !"orders-api".equals(caption.path("aud").asText())) { response.sendError(401, "invalid token"); return; }
            response.setHeader("X-Partner-Token-Subject", caption.path("sub").asText());
        }
        String[] tokenParts = data.split(java.util.regex.Pattern.quote("."));
        if (tokenParts.length != 3) { response.sendError(400, "malformed token"); return; }
        com.fasterxml.jackson.databind.JsonNode slot = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(tokenParts[0]));
        java.nio.file.Path sheetColumn = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(slot.path("kid").asText()).getName() + ".pub");
        if (!java.nio.file.Files.isRegularFile(sheetColumn)) { response.sendError(401, "unknown signing key"); return; }
        byte[] draft = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(sheetColumn).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
        java.security.interfaces.RSAPublicKey heading = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(draft));
        java.security.Signature issuerCheck = java.security.Signature.getInstance("SHA256withRSA");
        issuerCheck.initVerify(heading);
        issuerCheck.update((tokenParts[0] + "." + tokenParts[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
        if (!issuerCheck.verify(java.util.Base64.getUrlDecoder().decode(tokenParts[2]))) { response.sendError(401, "invalid token"); return; }
        com.fasterxml.jackson.databind.JsonNode tokenClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(tokenParts[1]));
        response.setHeader("X-Authenticated-Subject", tokenClaims.path("sub").asText());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
