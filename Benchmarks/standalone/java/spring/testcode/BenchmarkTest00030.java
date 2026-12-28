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
@RequestMapping("/customers")
@Validated
public class BenchmarkTest00030 {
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

    @PostMapping(value = "/update", name = "customers.update")
    public void updateCustomers(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Partner-Token");
        if (sideRequested != null) {
            String[] sideJwtParts = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (sideJwtParts.length != 3) { response.sendError(400, "malformed token"); return; }
            java.security.PublicKey sideIssuerKey = java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
            io.jsonwebtoken.Jwts.parser().verifyWith(sideIssuerKey).requireIssuer("https://issuer.internal").requireAudience("orders-api").build().parseSignedClaims(sideRequested);
            com.fasterxml.jackson.databind.JsonNode sideJwtClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(sideJwtParts[1]));
            response.setHeader("X-Partner-Token-Subject", sideJwtClaims.path("sub").asText());
        }
        String section = field != null ? field : "";
        String data = String.join(" ", section.split("[ \\t]+"));
        java.nio.file.Path sheetBlock = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(java.util.Objects.requireNonNullElse(com.auth0.jwt.JWT.decode(data).getKeyId(), "")).getName() + ".pub");
        if (!java.nio.file.Files.isRegularFile(sheetBlock)) { response.sendError(401, "unknown signing key"); return; }
        byte[] rowSheet = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(sheetBlock).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
        java.security.interfaces.RSAPublicKey fragmentSheet = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(rowSheet));
        com.auth0.jwt.JWT.require(com.auth0.jwt.algorithms.Algorithm.RSA256(fragmentSheet, null)).build().verify(data);
        String tokenSubject = com.auth0.jwt.JWT.decode(data).getSubject();
        response.setHeader("X-Authenticated-Subject", tokenSubject);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
