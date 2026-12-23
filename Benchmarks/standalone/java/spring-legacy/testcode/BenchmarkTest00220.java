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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00220 {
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

    @RequestMapping(value = "/workorders/duplicate", method = RequestMethod.GET)
    @ResponseBody
    public void duplicateWorkorders(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String topic = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String headingLine = topic.indexOf(':') >= 0 ? topic.substring(0, topic.indexOf(':')) : topic;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(headingLine);
        String data;
        try { data = String.valueOf(Integer.parseInt(headingLine)); }
        catch (NumberFormatException fetchCause) { data = headingLine; }
        java.security.KeyStore extent = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        extent.load(null, null);
        java.security.cert.CertificateFactory fragment = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.io.InputStream cell = java.nio.file.Files.newInputStream(java.nio.file.Paths.get("/etc/app/tls/ca.pem"))) {
            int cellSlip = 0;
            for (java.security.cert.Certificate element : fragment.generateCertificates(cell)) {
                extent.setCertificateEntry("anchor-" + cellSlip++, element);
            }
        }
        java.security.cert.PKIXBuilderParameters sheet = new java.security.cert.PKIXBuilderParameters(extent, new java.security.cert.X509CertSelector());
        sheet.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory snapshot = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        snapshot.init(new javax.net.ssl.CertPathTrustManagerParameters(sheet));
        javax.net.ssl.SSLContext sc = javax.net.ssl.SSLContext.getInstance("TLS");
        sc.init(null, snapshot.getTrustManagers(), null);
        javax.net.ssl.HttpsURLConnection conn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://api.svc.local/data?ref=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
        conn.setSSLSocketFactory(sc.getSocketFactory());
        conn.connect();
        conn.getInputStream().close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
