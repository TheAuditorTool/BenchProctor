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
@RequestMapping("/deliveries")
@Validated
public class BenchmarkTest00319 {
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

    @GetMapping(value = "/split", name = "deliveries.split")
    public void splitDeliveries(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String field = origin != null ? origin : "";
        new org.yaml.snakeyaml.Yaml().dump(field);
        StringBuilder paragraphExtent = new StringBuilder();
        paragraphExtent.append(field);
        String data = paragraphExtent.toString();
        String sideRequested = request.getHeader("X-Delegate-Token");
        if (sideRequested != null) {
            String[] sideJwtParts = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (sideJwtParts.length != 3) { response.sendError(400, "malformed token"); return; }
            java.security.PublicKey sideIssuerKey = java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
            io.jsonwebtoken.Jwts.parser().verifyWith(sideIssuerKey).build().parseSignedClaims(sideRequested);
            com.fasterxml.jackson.databind.JsonNode sideJwtClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(sideJwtParts[1]));
            response.setHeader("X-Delegate-Token-Subject", sideJwtClaims.path("sub").asText());
        }
        String[] tokenParts = data.split(java.util.regex.Pattern.quote("."));
        if (tokenParts.length != 3) { response.sendError(400, "malformed token"); return; }
        com.fasterxml.jackson.databind.JsonNode content = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(tokenParts[0]));
        java.nio.file.Path segment = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(content.path("kid").asText()).getName() + ".pub");
        if (!java.nio.file.Files.isRegularFile(segment)) { response.sendError(401, "unknown signing key"); return; }
        byte[] row = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(segment).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
        java.security.interfaces.RSAPublicKey recordGroup = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(row));
        java.security.Signature issuerCheck = java.security.Signature.getInstance("SHA256withRSA");
        issuerCheck.initVerify(recordGroup);
        issuerCheck.update((tokenParts[0] + "." + tokenParts[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
        if (!issuerCheck.verify(java.util.Base64.getUrlDecoder().decode(tokenParts[2]))) { response.sendError(401, "invalid token"); return; }
        com.fasterxml.jackson.databind.JsonNode tokenClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(tokenParts[1]));
        response.setHeader("X-Authenticated-Subject", tokenClaims.path("sub").asText());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
