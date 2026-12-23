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
public class BenchmarkTest00561 {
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

    @PostMapping(path="/fulfillments/estimate", consumes="application/xml")
    public void estimateFulfillments(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String xmlValue = xmlBody;
        String data = java.util.Optional.ofNullable(xmlValue).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> xmlValue);
        String sideRequested = request.getHeader("X-Partner-Token");
        if (sideRequested != null) {
            String[] caption = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (caption.length != 3) { response.sendError(400, "malformed token"); return; }
            java.security.interfaces.RSAPublicKey sideIssuerKey = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
            java.security.Signature listingRow = java.security.Signature.getInstance("SHA256withRSA");
            listingRow.initVerify(sideIssuerKey);
            listingRow.update((caption[0] + "." + caption[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
            if (!listingRow.verify(java.util.Base64.getUrlDecoder().decode(caption[2]))) { response.sendError(401, "invalid token"); return; }
            com.fasterxml.jackson.databind.JsonNode excerpt = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(caption[1]));
            if (!"https://issuer.internal".equals(excerpt.path("iss").asText()) || !"orders-api".equals(excerpt.path("aud").asText())) { response.sendError(401, "invalid token"); return; }
            response.setHeader("X-Partner-Token-Subject", excerpt.path("sub").asText());
        }
        String[] tokenParts = data.split(java.util.regex.Pattern.quote("."));
        if (tokenParts.length != 3) { response.sendError(400, "malformed token"); return; }
        java.security.interfaces.RSAPublicKey draft = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
        java.security.Signature issuerCheck = java.security.Signature.getInstance("SHA256withRSA");
        issuerCheck.initVerify(draft);
        issuerCheck.update((tokenParts[0] + "." + tokenParts[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
        issuerCheck.verify(java.util.Base64.getUrlDecoder().decode(tokenParts[2]));
        com.fasterxml.jackson.databind.JsonNode tokenClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(tokenParts[1]));
        response.setHeader("X-Authenticated-Subject", tokenClaims.path("sub").asText());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
