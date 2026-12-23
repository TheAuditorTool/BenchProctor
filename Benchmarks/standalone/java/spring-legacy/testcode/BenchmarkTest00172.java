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
public class BenchmarkTest00172 {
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

    @RequestMapping(path = {"/lessons/batch", "/lessons/batch/"}, method = RequestMethod.GET)
    public void batchLessons(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String element = origin != null ? origin : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(element);
        java.util.List<String> snapshotUnit = new java.util.ArrayList<>();
        for (String snapshot : element.split(",")) { snapshotUnit.add(snapshot.trim()); }
        String data = String.join(",", snapshotUnit);
        java.security.KeyStore fragment = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        fragment.load(null, null);
        java.security.cert.CertificateFactory topic = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.nio.file.DirectoryStream<java.nio.file.Path> snapshotTile = java.nio.file.Files.newDirectoryStream(java.nio.file.Paths.get("/etc/app/tls/certs"), "*.pem")) {
            for (java.nio.file.Path sheet : snapshotTile) {
                try (java.io.InputStream extent = java.nio.file.Files.newInputStream(sheet)) {
                    fragment.setCertificateEntry(sheet.getFileName().toString(), topic.generateCertificate(extent));
                }
            }
        }
        java.security.cert.PKIXBuilderParameters cell = new java.security.cert.PKIXBuilderParameters(fragment, new java.security.cert.X509CertSelector());
        cell.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory summaryItem = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        summaryItem.init(new javax.net.ssl.CertPathTrustManagerParameters(cell));
        javax.net.ssl.SSLContext textLine = javax.net.ssl.SSLContext.getInstance("TLS");
        textLine.init(null, summaryItem.getTrustManagers(), null);
        javax.net.ssl.HttpsURLConnection.setDefaultSSLSocketFactory(textLine.getSocketFactory());
        javax.net.ssl.HttpsURLConnection ratesConn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://partner.svc.internal/v1/rates?currency=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
        ratesConn.connect();
        response.setHeader("X-Rates-Status", String.valueOf(ratesConn.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
