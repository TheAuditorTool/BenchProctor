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
@RequestMapping("/vouchers")
@Validated
public class BenchmarkTest00163 {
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

    @GetMapping(value = "/assign/{*pathId}", name = "vouchers.assign")
    public void assignVouchers(@jakarta.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String panel = pathId.replaceFirst("^/", "");
        String sideRequested = request.getHeader("X-Delegate-Token");
        if (sideRequested != null) {
            String[] portionSheet = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (portionSheet.length != 3) { response.sendError(400, "malformed token"); return; }
            com.fasterxml.jackson.databind.JsonNode extent = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(portionSheet[0]));
            java.nio.file.Path sideIssuerKeyPath = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(extent.path("kid").asText()).getName() + ".pub");
            if (!java.nio.file.Files.isRegularFile(sideIssuerKeyPath)) { response.sendError(401, "unknown signing key"); return; }
            byte[] sideIssuerDer = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(sideIssuerKeyPath).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
            java.security.interfaces.RSAPublicKey sideIssuerKey = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(sideIssuerDer));
            java.security.Signature tile = java.security.Signature.getInstance("SHA256withRSA");
            tile.initVerify(sideIssuerKey);
            tile.update((portionSheet[0] + "." + portionSheet[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
            if (!tile.verify(java.util.Base64.getUrlDecoder().decode(portionSheet[2]))) { response.sendError(401, "invalid token"); return; }
            com.fasterxml.jackson.databind.JsonNode text = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(portionSheet[1]));
            response.setHeader("X-Delegate-Token-Subject", text.path("sub").asText());
        }
        String tokenSubject = com.auth0.jwt.JWT.decode(panel).getSubject();
        response.setHeader("X-Authenticated-Subject", tokenSubject);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
