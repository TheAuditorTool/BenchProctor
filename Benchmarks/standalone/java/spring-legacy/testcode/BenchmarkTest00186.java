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
@RequestMapping("/ratings")
@Validated
public class BenchmarkTest00186 {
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

    static final class PortfolioPiece {
        private final String pieceRecord;
        PortfolioPiece(String pieceRecord) { this.pieceRecord = java.util.Objects.requireNonNullElse(pieceRecord, "").strip(); }
        String getPayload() { return pieceRecord; }
    }

    @PostMapping(value = "/estimate", name = "ratings.estimate", consumes = "multipart/form-data")
    public void estimateRatings(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Kiosk-Token");
        if (sideRequested != null) {
            String[] sideJwtParts = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (sideJwtParts.length != 3) { response.sendError(400, "malformed token"); return; }
            com.fasterxml.jackson.databind.JsonNode excerpt = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(sideJwtParts[0]));
            java.nio.file.Path sideIssuerKeyPath = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(excerpt.path("kid").asText()).getName() + ".pub");
            if (!java.nio.file.Files.isRegularFile(sideIssuerKeyPath)) { response.sendError(401, "unknown signing key"); return; }
            byte[] sideIssuerDer = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(sideIssuerKeyPath).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
            java.security.interfaces.RSAPublicKey sideIssuerKey = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(sideIssuerDer));
            io.jsonwebtoken.Jwts.parser().verifyWith(sideIssuerKey).build().parseSignedClaims(sideRequested);
            com.fasterxml.jackson.databind.JsonNode sideJwtClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(sideJwtParts[1]));
            response.setHeader("X-Kiosk-Token-Subject", sideJwtClaims.path("sub").asText());
        }
        String sentence = multipartField != null ? multipartField : "";
        new org.yaml.snakeyaml.Yaml().dump(sentence);
        PortfolioPiece pieceRecord = new PortfolioPiece(sentence);
        String data = pieceRecord.getPayload();
        com.auth0.jwt.interfaces.DecodedJWT presentedToken = com.auth0.jwt.JWT.decode(data);
        java.nio.file.Path caption = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(java.util.Objects.requireNonNullElse(presentedToken.getKeyId(), "")).getName() + ".pub");
        if (!java.nio.file.Files.isRegularFile(caption)) { response.sendError(401, "unknown signing key"); return; }
        byte[] topicStrip = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(caption).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
        java.security.interfaces.RSAPublicKey slot = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(topicStrip));
        java.util.Map<String, com.auth0.jwt.algorithms.Algorithm> verifiers = java.util.Map.of("RS256", com.auth0.jwt.algorithms.Algorithm.RSA256(slot, null));
        com.auth0.jwt.algorithms.Algorithm tokenAlgorithm = verifiers.get(presentedToken.getAlgorithm());
        if (tokenAlgorithm == null) { response.sendError(401, "unsupported token algorithm"); return; }
        String tokenSubject = com.auth0.jwt.JWT.require(tokenAlgorithm).build().verify(presentedToken).getSubject();
        response.setHeader("X-Authenticated-Subject", tokenSubject);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
