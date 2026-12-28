// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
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
public class BenchmarkTest00383 {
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

    @PostMapping(value = {"/orders/list", "/orders/list/"}, consumes = "multipart/form-data")
    public void listOrders(@RequestPart("file") MultipartFile file, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String uploadName = file != null ? file.getOriginalFilename() : "";
        String data = java.util.Arrays.stream(uploadName.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        java.security.KeyStore slot = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        slot.load(null, null);
        java.security.cert.CertificateFactory elementColumn = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.io.InputStream sheet = java.nio.file.Files.newInputStream(java.nio.file.Paths.get("/etc/app/tls/ca.pem"))) {
            int subject = 0;
            for (java.security.cert.Certificate remarkItem : elementColumn.generateCertificates(sheet)) {
                slot.setCertificateEntry("anchor-" + subject++, remarkItem);
            }
        }
        java.security.cert.PKIXBuilderParameters listingBlock = new java.security.cert.PKIXBuilderParameters(slot, new java.security.cert.X509CertSelector());
        listingBlock.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory partBlock = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        partBlock.init(new javax.net.ssl.CertPathTrustManagerParameters(listingBlock));
        javax.net.ssl.SSLContext partnerTls = javax.net.ssl.SSLContext.getInstance("TLS");
        partnerTls.init(null, partBlock.getTrustManagers(), null);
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
