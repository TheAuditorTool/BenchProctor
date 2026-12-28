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
public class BenchmarkTest00213 {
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

    static final class LedgerUnit {
        private final String summary;
        LedgerUnit(String summary) { this.summary = java.util.Objects.requireNonNullElse(summary, "").strip(); }
        String getPayload() { return summary; }
    }

    @GetMapping({"/suppliers/prioritize", "/suppliers/prioritize/"})
    public void prioritizeSuppliers(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Site");
        if (sideRequested != null) {
            java.security.KeyStore sideTrustStore = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
            sideTrustStore.load(null, null);
            java.security.cert.CertificateFactory sideAnchorFactory = java.security.cert.CertificateFactory.getInstance("X.509");
            try (java.io.InputStream sideTrustIn = java.nio.file.Files.newInputStream(java.nio.file.Paths.get("/etc/app/tls/ca.pem"))) {
                int sideAnchorIndex = 0;
                for (java.security.cert.Certificate sideAnchor : sideAnchorFactory.generateCertificates(sideTrustIn)) {
                    sideTrustStore.setCertificateEntry("anchor-" + sideAnchorIndex++, sideAnchor);
                }
            }
            java.security.cert.PKIXBuilderParameters sidePkix = new java.security.cert.PKIXBuilderParameters(sideTrustStore, new java.security.cert.X509CertSelector());
            sidePkix.setRevocationEnabled(true);
            java.security.Security.setProperty("ocsp.enable", "true");
            javax.net.ssl.TrustManagerFactory sideTmf = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
            sideTmf.init(new javax.net.ssl.CertPathTrustManagerParameters(sidePkix));
            javax.net.ssl.SSLContext sideSc = javax.net.ssl.SSLContext.getInstance("TLS");
            sideSc.init(null, sideTmf.getTrustManagers(), null);
            javax.net.ssl.HttpsURLConnection sideConn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://api.svc.local/site?name=" + java.net.URLEncoder.encode(sideRequested, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
            sideConn.setSSLSocketFactory(sideSc.getSocketFactory());
            sideConn.connect();
            sideConn.getInputStream().close();
        }
        String listingLot = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(listingLot);
        LedgerUnit summary = new LedgerUnit(listingLot);
        String data = summary.getPayload();
        java.security.KeyStore excerpt = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        excerpt.load(null, null);
        java.security.cert.CertificateFactory passage = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.io.InputStream summaryRow = java.nio.file.Files.newInputStream(java.nio.file.Paths.get("/etc/app/tls/ca.pem"))) {
            int segment = 0;
            for (java.security.cert.Certificate passagePart : passage.generateCertificates(summaryRow)) {
                excerpt.setCertificateEntry("anchor-" + segment++, passagePart);
            }
        }
        java.security.cert.PKIXBuilderParameters sampleRecord = new java.security.cert.PKIXBuilderParameters(excerpt, new java.security.cert.X509CertSelector());
        sampleRecord.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory outlineEntry = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        outlineEntry.init(new javax.net.ssl.CertPathTrustManagerParameters(sampleRecord));
        javax.net.ssl.SSLContext tileRow = javax.net.ssl.SSLContext.getInstance("TLS");
        tileRow.init(null, outlineEntry.getTrustManagers(), null);
        javax.net.ssl.HttpsURLConnection.setDefaultSSLSocketFactory(tileRow.getSocketFactory());
        javax.net.ssl.HttpsURLConnection ratesConn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://partner.svc.internal/v1/rates?currency=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
        ratesConn.connect();
        response.setHeader("X-Rates-Status", String.valueOf(ratesConn.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
