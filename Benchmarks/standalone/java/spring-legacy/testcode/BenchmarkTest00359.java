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
public class BenchmarkTest00359 {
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

    @GetMapping({"/payments/reserve", "/payments/reserve/"})
    public void reservePayments(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-Host") String forwardedHost, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String extent = forwardedHost != null ? forwardedHost : "";
        String data;
        try { data = String.valueOf(Integer.parseInt(extent)); }
        catch (NumberFormatException renderFailure) { data = extent; }
        String sideRequested = request.getHeader("X-Device-Token");
        if (sideRequested != null) {
            String[] chunkRow = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (chunkRow.length != 3) { response.sendError(400, "malformed token"); return; }
            java.security.interfaces.RSAPublicKey sideIssuerKey = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
            java.security.Signature paragraph = java.security.Signature.getInstance("SHA256withRSA");
            paragraph.initVerify(sideIssuerKey);
            paragraph.update((chunkRow[0] + "." + chunkRow[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
            if (!paragraph.verify(java.util.Base64.getUrlDecoder().decode(chunkRow[2]))) { response.sendError(401, "invalid token"); return; }
            com.fasterxml.jackson.databind.JsonNode text = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(chunkRow[1]));
            if (!"https://issuer.internal".equals(text.path("iss").asText()) || !"orders-api".equals(text.path("aud").asText())) { response.sendError(401, "invalid token"); return; }
            response.setHeader("X-Device-Token-Subject", text.path("sub").asText());
        }
        com.auth0.jwt.interfaces.DecodedJWT presentedToken = com.auth0.jwt.JWT.decode(data);
        java.nio.file.Path elementPage = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(java.util.Objects.requireNonNullElse(presentedToken.getKeyId(), "")).getName() + ".pub");
        if (!java.nio.file.Files.isRegularFile(elementPage)) { response.sendError(401, "unknown signing key"); return; }
        byte[] pieceSheet = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(elementPage).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
        java.security.interfaces.RSAPublicKey entryColumn = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(pieceSheet));
        java.util.Map<String, com.auth0.jwt.algorithms.Algorithm> verifiers = java.util.Map.of("RS256", com.auth0.jwt.algorithms.Algorithm.RSA256(entryColumn, null));
        com.auth0.jwt.algorithms.Algorithm tokenAlgorithm = verifiers.get(presentedToken.getAlgorithm());
        if (tokenAlgorithm == null) { response.sendError(401, "unsupported token algorithm"); return; }
        String tokenSubject = com.auth0.jwt.JWT.require(tokenAlgorithm).build().verify(presentedToken).getSubject();
        response.setHeader("X-Authenticated-Subject", tokenSubject);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
