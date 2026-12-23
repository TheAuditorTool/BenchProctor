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
@Validated
public class BenchmarkTest00370 {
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

    record BundleEntry(String payload) {
        BundleEntry { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @RequestMapping(path = {"/facilities/archive", "/facilities/archive/"}, method = RequestMethod.POST)
    public void archiveFacilities(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String fieldValue = field != null ? field : "";
        BundleEntry payload = new BundleEntry(fieldValue);
        String data = payload.payload();
        String sideRequested = request.getHeader("X-Kiosk-Token");
        if (sideRequested != null) {
            java.security.interfaces.RSAPublicKey sideIssuerKey = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
            com.auth0.jwt.JWT.require(com.auth0.jwt.algorithms.Algorithm.RSA256(sideIssuerKey, null)).withIssuer("https://issuer.internal").withAudience("orders-api").build().verify(sideRequested);
            String text = com.auth0.jwt.JWT.decode(sideRequested).getSubject();
            response.setHeader("X-Kiosk-Token-Subject", text);
        }
        java.nio.file.Path clauseBatch = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(java.util.Objects.requireNonNullElse(com.auth0.jwt.JWT.decode(data).getKeyId(), "")).getName() + ".pub");
        if (!java.nio.file.Files.isRegularFile(clauseBatch)) { response.sendError(401, "unknown signing key"); return; }
        byte[] panel = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(clauseBatch).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
        java.security.interfaces.RSAPublicKey tile = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(panel));
        com.auth0.jwt.JWT.require(com.auth0.jwt.algorithms.Algorithm.RSA256(tile, null)).build().verify(data);
        String tokenSubject = com.auth0.jwt.JWT.decode(data).getSubject();
        response.setHeader("X-Authenticated-Subject", tokenSubject);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
