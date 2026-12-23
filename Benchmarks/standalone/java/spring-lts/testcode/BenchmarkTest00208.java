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
@RequestMapping("/locations")
@Validated
public class BenchmarkTest00208 {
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

    @GetMapping(value = "/track/{*pathId}", name = "locations.track")
    public void trackLocations(@jakarta.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String extent = pathId.replaceFirst("^/", "");
        String sideRequested = request.getHeader("X-Delegate-Token");
        if (sideRequested != null) {
            String[] clauseUnit = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (clauseUnit.length != 3) { response.sendError(400, "malformed token"); return; }
            com.fasterxml.jackson.databind.JsonNode panel = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(clauseUnit[0]));
            java.nio.file.Path sideIssuerKeyPath = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(panel.path("kid").asText()).getName() + ".pub");
            if (!java.nio.file.Files.isRegularFile(sideIssuerKeyPath)) { response.sendError(401, "unknown signing key"); return; }
            byte[] sideIssuerDer = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(sideIssuerKeyPath).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
            java.security.interfaces.RSAPublicKey sideIssuerKey = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(sideIssuerDer));
            java.security.Signature text = java.security.Signature.getInstance("SHA256withRSA");
            text.initVerify(sideIssuerKey);
            text.update((clauseUnit[0] + "." + clauseUnit[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
            if (!text.verify(java.util.Base64.getUrlDecoder().decode(clauseUnit[2]))) { response.sendError(401, "invalid token"); return; }
            com.fasterxml.jackson.databind.JsonNode tile = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(clauseUnit[1]));
            response.setHeader("X-Delegate-Token-Subject", tile.path("sub").asText());
        }
        java.security.interfaces.RSAPublicKey tilePanel = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
        com.auth0.jwt.JWT.require(com.auth0.jwt.algorithms.Algorithm.RSA256(tilePanel, null)).build().verify(extent);
        String tokenSubject = com.auth0.jwt.JWT.decode(extent).getSubject();
        response.setHeader("X-Authenticated-Subject", tokenSubject);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
