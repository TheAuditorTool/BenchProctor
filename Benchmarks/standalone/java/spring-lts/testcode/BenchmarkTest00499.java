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
public class BenchmarkTest00499 {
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

    @GetMapping("/credits/confirm")
    public void confirmCredits(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String quote = userAgent != null ? userAgent : "";
        new org.yaml.snakeyaml.Yaml().dump(quote);
        String data = String.format("%.65536s", quote);
        java.security.KeyStore extentBlock = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        extentBlock.load(null, null);
        java.security.cert.CertificateFactory section = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.io.InputStream remark = java.nio.file.Files.newInputStream(java.nio.file.Paths.get("/etc/app/tls/ca.pem"))) {
            int card = 0;
            for (java.security.cert.Certificate snapshotGroup : section.generateCertificates(remark)) {
                extentBlock.setCertificateEntry("anchor-" + card++, snapshotGroup);
            }
        }
        java.security.cert.PKIXBuilderParameters panel = new java.security.cert.PKIXBuilderParameters(extentBlock, new java.security.cert.X509CertSelector());
        panel.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory slot = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        slot.init(new javax.net.ssl.CertPathTrustManagerParameters(panel));
        javax.net.ssl.SSLContext field = javax.net.ssl.SSLContext.getInstance("TLS");
        field.init(null, slot.getTrustManagers(), null);
        javax.net.ssl.HttpsURLConnection.setDefaultSSLSocketFactory(field.getSocketFactory());
        javax.net.ssl.HttpsURLConnection ratesConn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://partner.svc.internal/v1/rates?currency=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
        ratesConn.connect();
        response.setHeader("X-Rates-Status", String.valueOf(ratesConn.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
