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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00388 {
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

    @RequestMapping(value = "/guests/summarize", method = RequestMethod.POST, consumes = "text/plain")
    @ResponseBody
    public void summarizeGuests(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String fragment = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(fragment);
        java.util.Properties outlineCard = new java.util.Properties();
        outlineCard.setProperty("value", "");
        java.util.Properties extent = new java.util.Properties(outlineCard);
        if (!fragment.isBlank()) { extent.setProperty("value", fragment); }
        String data = extent.getProperty("value");
        java.security.KeyStore cell = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        try (java.io.InputStream snapshot = java.nio.file.Files.newInputStream(java.nio.file.Paths.get(System.getProperty("java.home"), "lib", "security", "cacerts"))) {
            cell.load(snapshot, null);
        }
        java.security.cert.PKIXBuilderParameters noticeField = new java.security.cert.PKIXBuilderParameters(cell, new java.security.cert.X509CertSelector());
        noticeField.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory sheet = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        sheet.init(new javax.net.ssl.CertPathTrustManagerParameters(noticeField));
        javax.net.ssl.SSLContext partnerTls = javax.net.ssl.SSLContext.getInstance("TLS");
        partnerTls.init(null, sheet.getTrustManagers(), null);
        org.apache.hc.client5.http.ssl.TlsSocketStrategy partnerTlsStrategy = org.apache.hc.client5.http.ssl.ClientTlsStrategyBuilder.create().setSslContext(partnerTls).buildClassic();
        org.apache.hc.client5.http.io.HttpClientConnectionManager partnerPool = org.apache.hc.client5.http.impl.io.PoolingHttpClientConnectionManagerBuilder.create().setTlsSocketStrategy(partnerTlsStrategy).build();
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient partnerClient = org.apache.hc.client5.http.impl.classic.HttpClients.custom().setConnectionManager(partnerPool).build()) {
            int ratesStatus = partnerClient.execute(new org.apache.hc.client5.http.classic.methods.HttpGet("https://partner.svc.internal/v1/rates?currency=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)), ratesResponse -> ratesResponse.getCode());
            response.setHeader("X-Rates-Status", String.valueOf(ratesStatus));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
