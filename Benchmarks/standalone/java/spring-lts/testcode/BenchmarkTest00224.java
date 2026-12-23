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
@RequestMapping("/transfers")
@Validated
public class BenchmarkTest00224 {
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

    @GetMapping(value = "/show", name = "transfers.show")
    public void showTransfers(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-Host") String forwardedHost, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String section = forwardedHost != null ? forwardedHost : "";
        java.util.regex.Matcher textStack = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(section);
        String data = textStack.matches() ? textStack.group(1) : "";
        java.security.KeyStore field = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        field.load(null, null);
        java.security.cert.CertificateFactory quote = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.nio.file.DirectoryStream<java.nio.file.Path> panel = java.nio.file.Files.newDirectoryStream(java.nio.file.Paths.get("/etc/app/tls/certs"), "*.pem")) {
            for (java.nio.file.Path noteExtent : panel) {
                try (java.io.InputStream slot = java.nio.file.Files.newInputStream(noteExtent)) {
                    field.setCertificateEntry(noteExtent.getFileName().toString(), quote.generateCertificate(slot));
                }
            }
        }
        java.security.cert.PKIXBuilderParameters card = new java.security.cert.PKIXBuilderParameters(field, new java.security.cert.X509CertSelector());
        card.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory remark = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        remark.init(new javax.net.ssl.CertPathTrustManagerParameters(card));
        javax.net.ssl.SSLContext snapshotGroup = javax.net.ssl.SSLContext.getInstance("TLS");
        snapshotGroup.init(null, remark.getTrustManagers(), null);
        javax.net.ssl.HttpsURLConnection.setDefaultSSLSocketFactory(snapshotGroup.getSocketFactory());
        javax.net.ssl.HttpsURLConnection ratesConn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://partner.svc.internal/v1/rates?currency=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
        ratesConn.connect();
        response.setHeader("X-Rates-Status", String.valueOf(ratesConn.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
