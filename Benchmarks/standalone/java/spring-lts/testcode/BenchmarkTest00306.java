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
public class BenchmarkTest00306 {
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

    @GetMapping({"/carts/reserve", "/carts/reserve/"})
    public void reserveCarts(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sample = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(sample);
        java.io.StringWriter memoCard = new java.io.StringWriter();
        new java.io.PrintWriter(memoCard).printf("%s", sample);
        String data = memoCard.toString();
        java.security.KeyStore entry = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        entry.load(null, null);
        java.security.cert.CertificateFactory clause = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.nio.file.DirectoryStream<java.nio.file.Path> block = java.nio.file.Files.newDirectoryStream(java.nio.file.Paths.get("/etc/app/tls/certs"), "*.pem")) {
            for (java.nio.file.Path elementSheet : block) {
                try (java.io.InputStream memoEntry = java.nio.file.Files.newInputStream(elementSheet)) {
                    entry.setCertificateEntry(elementSheet.getFileName().toString(), clause.generateCertificate(memoEntry));
                }
            }
        }
        java.security.cert.PKIXBuilderParameters paragraphGroup = new java.security.cert.PKIXBuilderParameters(entry, new java.security.cert.X509CertSelector());
        paragraphGroup.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory stripLot = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        stripLot.init(new javax.net.ssl.CertPathTrustManagerParameters(paragraphGroup));
        javax.net.ssl.SSLContext fragmentUnit = javax.net.ssl.SSLContext.getInstance("TLS");
        fragmentUnit.init(null, stripLot.getTrustManagers(), null);
        javax.net.ssl.HttpsURLConnection.setDefaultSSLSocketFactory(fragmentUnit.getSocketFactory());
        javax.net.ssl.HttpsURLConnection ratesConn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://partner.svc.internal/v1/rates?currency=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
        ratesConn.connect();
        response.setHeader("X-Rates-Status", String.valueOf(ratesConn.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
