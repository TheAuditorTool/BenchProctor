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
public class BenchmarkTest00150 {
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

    @GetMapping({"/rewards/merge/{*pathId}"})
    public void mergeRewards(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String fragment = pathId.replaceFirst("^/", "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(fragment);
        String data;
        if (fragment.length() > 65536) { data = fragment.substring(0, 65536); }
        else { data = fragment; }
        java.security.KeyStore elementUnit = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        elementUnit.load(null, null);
        java.security.cert.CertificateFactory element = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.io.InputStream extent = java.nio.file.Files.newInputStream(java.nio.file.Paths.get("/etc/app/tls/ca.pem"))) {
            int topic = 0;
            for (java.security.cert.Certificate stripGroup : element.generateCertificates(extent)) {
                elementUnit.setCertificateEntry("anchor-" + topic++, stripGroup);
            }
        }
        java.security.cert.PKIXBuilderParameters cell = new java.security.cert.PKIXBuilderParameters(elementUnit, new java.security.cert.X509CertSelector());
        cell.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory snapshot = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        snapshot.init(new javax.net.ssl.CertPathTrustManagerParameters(cell));
        javax.net.ssl.SSLContext sheet = javax.net.ssl.SSLContext.getInstance("TLS");
        sheet.init(null, snapshot.getTrustManagers(), null);
        javax.net.ssl.HttpsURLConnection.setDefaultSSLSocketFactory(sheet.getSocketFactory());
        javax.net.ssl.HttpsURLConnection ratesConn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://partner.svc.internal/v1/rates?currency=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
        ratesConn.connect();
        response.setHeader("X-Rates-Status", String.valueOf(ratesConn.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
