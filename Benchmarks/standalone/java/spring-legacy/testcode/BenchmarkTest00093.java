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
@RequestMapping("/rewards")
@Validated
public class BenchmarkTest00093 {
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

    @GetMapping(value = "/settle", name = "rewards.settle")
    public void settleRewards(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String summary = xCustomHeader != null ? xCustomHeader : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(summary);
        String data;
        if (summary.length() > 65536) { data = summary.substring(0, 65536); }
        else { data = summary; }
        java.security.KeyStore paragraphCard = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        paragraphCard.load(null, null);
        java.security.cert.CertificateFactory segment = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.io.InputStream excerpt = java.nio.file.Files.newInputStream(java.nio.file.Paths.get("/etc/app/tls/ca.pem"))) {
            int pageCard = 0;
            for (java.security.cert.Certificate partLot : segment.generateCertificates(excerpt)) {
                paragraphCard.setCertificateEntry("anchor-" + pageCard++, partLot);
            }
        }
        java.security.cert.PKIXBuilderParameters memoTile = new java.security.cert.PKIXBuilderParameters(paragraphCard, new java.security.cert.X509CertSelector());
        memoTile.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory tileExtent = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        tileExtent.init(new javax.net.ssl.CertPathTrustManagerParameters(memoTile));
        javax.net.ssl.SSLContext partnerTls = javax.net.ssl.SSLContext.getInstance("TLS");
        partnerTls.init(null, tileExtent.getTrustManagers(), null);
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
