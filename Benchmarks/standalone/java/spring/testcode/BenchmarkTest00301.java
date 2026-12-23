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
public class BenchmarkTest00301 {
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

    @GetMapping({"/parcels/create", "/parcels/create/"})
    public void createParcels(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String item = xCustomHeader != null ? xCustomHeader : "";
        new org.yaml.snakeyaml.Yaml().dump(item);
        String sideRequested = request.getHeader("X-Agent-Token");
        if (sideRequested != null) {
            String[] blockTile = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (blockTile.length != 3) { response.sendError(400, "malformed token"); return; }
            java.security.interfaces.RSAPublicKey sideIssuerKey = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
            java.security.Signature segment = java.security.Signature.getInstance("SHA256withRSA");
            segment.initVerify(sideIssuerKey);
            segment.update((blockTile[0] + "." + blockTile[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
            if (!segment.verify(java.util.Base64.getUrlDecoder().decode(blockTile[2]))) { response.sendError(401, "invalid token"); return; }
            com.fasterxml.jackson.databind.JsonNode field = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(blockTile[1]));
            if (!"https://issuer.internal".equals(field.path("iss").asText()) || !"orders-api".equals(field.path("aud").asText())) { response.sendError(401, "invalid token"); return; }
            response.setHeader("X-Agent-Token-Subject", field.path("sub").asText());
        }
        String[] jwtParts = item.split(java.util.regex.Pattern.quote("."));
        if (jwtParts.length != 3) { response.sendError(400, "malformed token"); return; }
        com.fasterxml.jackson.databind.JsonNode paragraphLeaf = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(jwtParts[0]));
        java.nio.file.Path row = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(paragraphLeaf.path("kid").asText()).getName() + ".pub");
        if (!java.nio.file.Files.isRegularFile(row)) { response.sendError(401, "unknown signing key"); return; }
        byte[] content = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(row).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
        java.security.interfaces.RSAPublicKey title = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(content));
        io.jsonwebtoken.Jwts.parser().verifyWith(title).build().parseSignedClaims(item);
        com.fasterxml.jackson.databind.JsonNode jwtClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(jwtParts[1]));
        response.setHeader("X-Authenticated-Subject", jwtClaims.path("sub").asText());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
