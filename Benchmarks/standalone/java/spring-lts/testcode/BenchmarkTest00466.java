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
public class BenchmarkTest00466 {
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

    @GetMapping({"/loans/close", "/loans/close/"})
    public void closeLoans(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String column = userAgent != null ? userAgent : "";
        new org.yaml.snakeyaml.Yaml().dump(column);
        String data = java.util.Arrays.stream(column.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        java.security.KeyStore subjectStrip = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        subjectStrip.load(null, null);
        java.security.cert.CertificateFactory sample = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.io.InputStream outline = java.nio.file.Files.newInputStream(java.nio.file.Paths.get("/etc/app/tls/ca.pem"))) {
            int entry = 0;
            for (java.security.cert.Certificate panelEntry : sample.generateCertificates(outline)) {
                subjectStrip.setCertificateEntry("anchor-" + entry++, panelEntry);
            }
        }
        java.security.cert.PKIXBuilderParameters clause = new java.security.cert.PKIXBuilderParameters(subjectStrip, new java.security.cert.X509CertSelector());
        clause.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory topic = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        topic.init(new javax.net.ssl.CertPathTrustManagerParameters(clause));
        javax.net.ssl.SSLContext listingPanel = javax.net.ssl.SSLContext.getInstance("TLS");
        listingPanel.init(null, topic.getTrustManagers(), null);
        javax.net.ssl.HttpsURLConnection.setDefaultSSLSocketFactory(listingPanel.getSocketFactory());
        javax.net.ssl.HttpsURLConnection ratesConn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://partner.svc.internal/v1/rates?currency=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
        ratesConn.connect();
        response.setHeader("X-Rates-Status", String.valueOf(ratesConn.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
