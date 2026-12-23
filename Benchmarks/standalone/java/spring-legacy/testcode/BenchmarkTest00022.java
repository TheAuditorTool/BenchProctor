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
public class BenchmarkTest00022 {
    private static class BookletField {
        public String query;
        public java.util.Map<String, Object> variables;
        public BookletField() {}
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

    @RequestMapping(path = {"/workorders/pin", "/workorders/pin/"}, method = RequestMethod.POST, consumes = "application/json")
    public void pinWorkorders(@RequestBody BookletField req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Delegate-Token");
        if (sideRequested != null) {
            String[] sideJwtParts = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (sideJwtParts.length != 3) { response.sendError(400, "malformed token"); return; }
            java.security.PublicKey sideIssuerKey = java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
            io.jsonwebtoken.Jwts.parser().verifyWith(sideIssuerKey).requireIssuer("https://issuer.internal").requireAudience("orders-api").build().parseSignedClaims(sideRequested);
            com.fasterxml.jackson.databind.JsonNode sideJwtClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(sideJwtParts[1]));
            response.setHeader("X-Delegate-Token-Subject", sideJwtClaims.path("sub").asText());
        }
        String strip = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(strip);
        java.util.List<String> segmentLeaf = new java.util.ArrayList<>();
        for (String draft : strip.split(",")) { segmentLeaf.add(draft.trim()); }
        String data = String.join(",", segmentLeaf);
        java.security.interfaces.RSAPublicKey excerpt = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
        com.auth0.jwt.interfaces.DecodedJWT presentedToken = com.auth0.jwt.JWT.decode(data);
        java.util.Map<String, com.auth0.jwt.algorithms.Algorithm> verifiers = java.util.Map.of("RS256", com.auth0.jwt.algorithms.Algorithm.RSA256(excerpt, null));
        com.auth0.jwt.algorithms.Algorithm tokenAlgorithm = verifiers.get(presentedToken.getAlgorithm());
        if (tokenAlgorithm == null) { response.sendError(401, "unsupported token algorithm"); return; }
        String tokenSubject = com.auth0.jwt.JWT.require(tokenAlgorithm).build().verify(presentedToken).getSubject();
        response.setHeader("X-Authenticated-Subject", tokenSubject);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
