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
@RequestMapping("/departments")
@Validated
public class BenchmarkTest00393 {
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

    private static String arrangeField(String v) { return v.strip(); }

    @PostMapping(value = "/review", name = "departments.review", consumes = "text/plain")
    public void reviewDepartments(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String phrase = rawBody != null ? rawBody : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(phrase);
        String data = arrangeField(phrase);
        String sideRequested = request.getHeader("X-Agent-Token");
        if (sideRequested != null) {
            String[] sideTokenParts = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (sideTokenParts.length != 3) { response.sendError(400, "malformed token"); return; }
            com.fasterxml.jackson.databind.JsonNode sheetPart = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(sideTokenParts[0]));
            java.nio.file.Path part = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(sheetPart.path("kid").asText()).getName() + ".pub");
            if (!java.nio.file.Files.isRegularFile(part)) { response.sendError(401, "unknown signing key"); return; }
            byte[] pageLeaf = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(part).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
            java.security.interfaces.RSAPublicKey sideIssuerKey = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(pageLeaf));
            java.security.Signature sideIssuerCheck = java.security.Signature.getInstance("SHA256withRSA");
            sideIssuerCheck.initVerify(sideIssuerKey);
            sideIssuerCheck.update((sideTokenParts[0] + "." + sideTokenParts[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
            if (!sideIssuerCheck.verify(java.util.Base64.getUrlDecoder().decode(sideTokenParts[2]))) { response.sendError(401, "invalid token"); return; }
            com.fasterxml.jackson.databind.JsonNode sideTokenClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(sideTokenParts[1]));
            response.setHeader("X-Agent-Token-Subject", sideTokenClaims.path("sub").asText());
        }
        String[] tokenParts = data.split(java.util.regex.Pattern.quote("."));
        if (tokenParts.length != 3) { response.sendError(400, "malformed token"); return; }
        com.fasterxml.jackson.databind.JsonNode pageLot = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(tokenParts[0]));
        java.nio.file.Path blockPiece = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(pageLot.path("kid").asText()).getName() + ".pub");
        if (!java.nio.file.Files.isRegularFile(blockPiece)) { response.sendError(401, "unknown signing key"); return; }
        byte[] fieldStrip = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(blockPiece).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
        java.security.interfaces.RSAPublicKey portionEntry = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(fieldStrip));
        java.security.Signature issuerCheck = java.security.Signature.getInstance("SHA256withRSA");
        issuerCheck.initVerify(portionEntry);
        issuerCheck.update((tokenParts[0] + "." + tokenParts[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
        if (!issuerCheck.verify(java.util.Base64.getUrlDecoder().decode(tokenParts[2]))) { response.sendError(401, "invalid token"); return; }
        com.fasterxml.jackson.databind.JsonNode tokenClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(tokenParts[1]));
        response.setHeader("X-Authenticated-Subject", tokenClaims.path("sub").asText());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
