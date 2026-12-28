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
public class BenchmarkTest00475 {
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

    @RequestMapping(path = {"/warehouses/reassign", "/warehouses/reassign/"}, method = RequestMethod.GET)
    public void reassignWarehouses(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-Host") String forwardedHost, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = forwardedHost != null ? forwardedHost : "";
        String data;
        try { data = String.valueOf(Integer.parseInt(paragraph)); }
        catch (NumberFormatException inputFault) { data = paragraph; }
        String sideRequested = request.getHeader("X-Device-Token");
        if (sideRequested != null) {
            String[] cardPart = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (cardPart.length != 3) { response.sendError(400, "malformed token"); return; }
            java.security.interfaces.RSAPublicKey sideIssuerKey = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
            java.security.Signature extent = java.security.Signature.getInstance("SHA256withRSA");
            extent.initVerify(sideIssuerKey);
            extent.update((cardPart[0] + "." + cardPart[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
            if (!extent.verify(java.util.Base64.getUrlDecoder().decode(cardPart[2]))) { response.sendError(401, "invalid token"); return; }
            com.fasterxml.jackson.databind.JsonNode sheet = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(cardPart[1]));
            if (!"https://issuer.internal".equals(sheet.path("iss").asText()) || !"orders-api".equals(sheet.path("aud").asText())) { response.sendError(401, "invalid token"); return; }
            response.setHeader("X-Device-Token-Subject", sheet.path("sub").asText());
        }
        java.security.interfaces.RSAPublicKey block = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
        com.auth0.jwt.interfaces.DecodedJWT presentedToken = com.auth0.jwt.JWT.decode(data);
        java.util.Map<String, com.auth0.jwt.algorithms.Algorithm> verifiers = java.util.Map.of("RS256", com.auth0.jwt.algorithms.Algorithm.RSA256(block, null), "HS256", com.auth0.jwt.algorithms.Algorithm.HMAC256(block.getEncoded()));
        com.auth0.jwt.algorithms.Algorithm tokenAlgorithm = verifiers.get(presentedToken.getAlgorithm());
        if (tokenAlgorithm == null) { response.sendError(401, "unsupported token algorithm"); return; }
        String tokenSubject = com.auth0.jwt.JWT.require(tokenAlgorithm).build().verify(presentedToken).getSubject();
        response.setHeader("X-Authenticated-Subject", tokenSubject);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
