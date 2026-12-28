// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.net.*;
import javax.net.ssl.*;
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
public class BenchmarkTest00173 {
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

    @GetMapping({"/promotions/assign", "/promotions/assign/"})
    public void assignPromotions(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String extentStack = authorization != null ? authorization : "";
        String data = java.util.Arrays.stream(extentStack.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        String sideRequested = request.getHeader("X-Device-Token");
        if (sideRequested != null) {
            String[] sideTokenParts = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (sideTokenParts.length != 3) { response.sendError(400, "malformed token"); return; }
            com.fasterxml.jackson.databind.JsonNode part = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(sideTokenParts[0]));
            java.nio.file.Path cell = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(part.path("kid").asText()).getName() + ".pub");
            if (!java.nio.file.Files.isRegularFile(cell)) { response.sendError(401, "unknown signing key"); return; }
            byte[] caption = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(cell).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
            java.security.interfaces.RSAPublicKey sideIssuerKey = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(caption));
            java.security.Signature sideIssuerCheck = java.security.Signature.getInstance("SHA256withRSA");
            sideIssuerCheck.initVerify(sideIssuerKey);
            sideIssuerCheck.update((sideTokenParts[0] + "." + sideTokenParts[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
            if (!sideIssuerCheck.verify(java.util.Base64.getUrlDecoder().decode(sideTokenParts[2]))) { response.sendError(401, "invalid token"); return; }
            com.fasterxml.jackson.databind.JsonNode sideTokenClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(sideTokenParts[1]));
            response.setHeader("X-Device-Token-Subject", sideTokenClaims.path("sub").asText());
        }
        String[] jwtParts = data.split(java.util.regex.Pattern.quote("."));
        if (jwtParts.length != 3) { response.sendError(400, "malformed token"); return; }
        com.fasterxml.jackson.databind.JsonNode stripItem = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(jwtParts[0]));
        java.nio.file.Path portion = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(stripItem.path("kid").asText()).getName() + ".pub");
        if (!java.nio.file.Files.isRegularFile(portion)) { response.sendError(401, "unknown signing key"); return; }
        byte[] remarkColumn = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(portion).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
        java.security.interfaces.RSAPublicKey captionPart = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(remarkColumn));
        io.jsonwebtoken.Jwts.parser().verifyWith(captionPart).build().parseSignedClaims(data);
        com.fasterxml.jackson.databind.JsonNode jwtClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(jwtParts[1]));
        response.setHeader("X-Authenticated-Subject", jwtClaims.path("sub").asText());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
