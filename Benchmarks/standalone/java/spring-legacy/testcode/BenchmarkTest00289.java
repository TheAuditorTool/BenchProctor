// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;
import javax.net.ssl.*;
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
public class BenchmarkTest00289 {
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

    @RequestMapping(path = {"/estimates/pause", "/estimates/pause/"}, method = RequestMethod.GET)
    public void pauseEstimates(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Accept") String accept, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String quote = accept != null ? accept : "";
        new org.yaml.snakeyaml.Yaml().dump(quote);
        String data = java.util.Optional.ofNullable(quote).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> quote);
        java.security.KeyStore panelTile = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        panelTile.load(null, null);
        java.security.cert.CertificateFactory summary = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.nio.file.DirectoryStream<java.nio.file.Path> segment = java.nio.file.Files.newDirectoryStream(java.nio.file.Paths.get("/etc/app/tls/certs"), "*.pem")) {
            for (java.nio.file.Path passagePanel : segment) {
                try (java.io.InputStream extentLine = java.nio.file.Files.newInputStream(passagePanel)) {
                    panelTile.setCertificateEntry(passagePanel.getFileName().toString(), summary.generateCertificate(extentLine));
                }
            }
        }
        java.security.cert.PKIXBuilderParameters stripGroup = new java.security.cert.PKIXBuilderParameters(panelTile, new java.security.cert.X509CertSelector());
        stripGroup.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory recordBlock = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        recordBlock.init(new javax.net.ssl.CertPathTrustManagerParameters(stripGroup));
        javax.net.ssl.SSLContext sc = javax.net.ssl.SSLContext.getInstance("TLS");
        sc.init(null, recordBlock.getTrustManagers(), null);
        javax.net.ssl.HttpsURLConnection conn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://api.svc.local/data?ref=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
        conn.setSSLSocketFactory(sc.getSocketFactory());
        conn.connect();
        conn.getInputStream().close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
