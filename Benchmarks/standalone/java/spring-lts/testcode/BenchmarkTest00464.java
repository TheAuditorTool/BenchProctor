// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.net.*;
import javax.net.ssl.*;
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
public class BenchmarkTest00464 {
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

    @PostMapping("/contracts/create")
    public void createContracts(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("team");
        if (sideRequested != null) {
            java.security.KeyStore sideTrustStore = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
            sideTrustStore.load(null, null);
            java.security.cert.CertificateFactory sideAnchorFactory = java.security.cert.CertificateFactory.getInstance("X.509");
            try (java.io.InputStream sideTrustIn = java.nio.file.Files.newInputStream(java.nio.file.Paths.get("/etc/app/tls/ca.pem"))) {
                int sample = 0;
                for (java.security.cert.Certificate slotUnit : sideAnchorFactory.generateCertificates(sideTrustIn)) {
                    sideTrustStore.setCertificateEntry("anchor-" + sample++, slotUnit);
                }
            }
            java.security.cert.PKIXBuilderParameters sidePkix = new java.security.cert.PKIXBuilderParameters(sideTrustStore, new java.security.cert.X509CertSelector());
            sidePkix.setRevocationEnabled(true);
            java.security.Security.setProperty("ocsp.enable", "true");
            javax.net.ssl.TrustManagerFactory sideTmf = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
            sideTmf.init(new javax.net.ssl.CertPathTrustManagerParameters(sidePkix));
            javax.net.ssl.SSLContext sideSc = javax.net.ssl.SSLContext.getInstance("TLS");
            sideSc.init(null, sideTmf.getTrustManagers(), null);
            javax.net.ssl.HttpsURLConnection sideConn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://api.svc.local/team?name=" + java.net.URLEncoder.encode(sideRequested, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
            sideConn.setSSLSocketFactory(sideSc.getSocketFactory());
            sideConn.connect();
            sideConn.getInputStream().close();
        }
        String entry = field != null ? field : "";
        new org.yaml.snakeyaml.Yaml().dump(entry);
        String data = java.util.Optional.ofNullable(entry).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> entry);
        java.security.KeyStore topic = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        topic.load(null, null);
        java.security.cert.CertificateFactory entryRow = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.nio.file.DirectoryStream<java.nio.file.Path> paragraphRecord = java.nio.file.Files.newDirectoryStream(java.nio.file.Paths.get("/etc/app/tls/certs"), "*.pem")) {
            for (java.nio.file.Path entryLine : paragraphRecord) {
                try (java.io.InputStream portionRecord = java.nio.file.Files.newInputStream(entryLine)) {
                    topic.setCertificateEntry(entryLine.getFileName().toString(), entryRow.generateCertificate(portionRecord));
                }
            }
        }
        java.security.cert.PKIXBuilderParameters partExtent = new java.security.cert.PKIXBuilderParameters(topic, new java.security.cert.X509CertSelector());
        partExtent.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory topicUnit = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        topicUnit.init(new javax.net.ssl.CertPathTrustManagerParameters(partExtent));
        javax.net.ssl.SSLContext sc = javax.net.ssl.SSLContext.getInstance("TLS");
        sc.init(null, topicUnit.getTrustManagers(), null);
        javax.net.ssl.HttpsURLConnection conn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://api.svc.local/data?ref=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
        conn.setSSLSocketFactory(sc.getSocketFactory());
        conn.connect();
        conn.getInputStream().close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
