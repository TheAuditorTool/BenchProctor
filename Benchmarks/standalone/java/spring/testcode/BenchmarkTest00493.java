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
public class BenchmarkTest00493 {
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

    @GetMapping({"/tickets/archive", "/tickets/archive/"})
    public void archiveTickets(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-Host") String forwardedHost, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String section = forwardedHost != null ? forwardedHost : "";
        java.util.function.Function<String,String> headingField = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = headingField.apply(section);
        String sideRequested = request.getHeader("X-Kiosk-Token");
        if (sideRequested != null) {
            String[] sideTokenParts = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (sideTokenParts.length != 3) { response.sendError(400, "malformed token"); return; }
            java.security.interfaces.RSAPublicKey sideIssuerKey = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
            java.security.Signature sideIssuerCheck = java.security.Signature.getInstance("SHA256withRSA");
            sideIssuerCheck.initVerify(sideIssuerKey);
            sideIssuerCheck.update((sideTokenParts[0] + "." + sideTokenParts[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
            if (!sideIssuerCheck.verify(java.util.Base64.getUrlDecoder().decode(sideTokenParts[2]))) { response.sendError(401, "invalid token"); return; }
            com.fasterxml.jackson.databind.JsonNode sideTokenClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(sideTokenParts[1]));
            response.setHeader("X-Kiosk-Token-Subject", sideTokenClaims.path("sub").asText());
        }
        String[] row = data.split(java.util.regex.Pattern.quote("."));
        if (row.length != 3) { response.sendError(400, "malformed token"); return; }
        com.fasterxml.jackson.databind.JsonNode field = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(row[0]));
        java.nio.file.Path element = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(field.path("kid").asText()).getName() + ".pub");
        if (!java.nio.file.Files.isRegularFile(element)) { response.sendError(401, "unknown signing key"); return; }
        byte[] blockUnit = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(element).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
        java.security.interfaces.RSAPublicKey blockPage = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(blockUnit));
        io.jsonwebtoken.Jwts.parser().verifyWith(blockPage).build().parseSignedClaims(data);
        com.fasterxml.jackson.databind.JsonNode listingStrip = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(row[1]));
        response.setHeader("X-Authenticated-Subject", listingStrip.path("sub").asText());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
