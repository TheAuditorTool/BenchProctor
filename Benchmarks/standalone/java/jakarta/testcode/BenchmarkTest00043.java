// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00043 {

    @Provider
    public static class BindingRestrictionFilter implements ContainerRequestFilter {
        @Override
        public void filter(ContainerRequestContext requestContext) {
            requestContext.getHeaders().remove("X-Internal-Bind");
        }
    }

    @Provider
    public static class FailureMapper implements ExceptionMapper<Exception> {
        @Override
        public Response toResponse(Exception ex) {
            if (ex instanceof WebApplicationException) {
                return ((WebApplicationException) ex).getResponse();
            }
            return Response.status(500).entity("request failed").build();
        }
    }

    @POST
    @Path("/claims/update")
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response updateClaims(@jakarta.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sample = xmlBody;
        new org.yaml.snakeyaml.Yaml().dump(sample);
        java.io.StringWriter sw = new java.io.StringWriter();
        new java.io.PrintWriter(sw).printf("%s", sample);
        String data = sw.toString();
        java.security.KeyStore stripUnit = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        stripUnit.load(null, null);
        java.security.cert.CertificateFactory row = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.io.InputStream heading = java.nio.file.Files.newInputStream(java.nio.file.Paths.get("/etc/app/tls/ca.pem"))) {
            int item = 0;
            for (java.security.cert.Certificate remarkUnit : row.generateCertificates(heading)) {
                stripUnit.setCertificateEntry("anchor-" + item++, remarkUnit);
            }
        }
        java.security.cert.PKIXBuilderParameters outline = new java.security.cert.PKIXBuilderParameters(stripUnit, new java.security.cert.X509CertSelector());
        outline.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory memo = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        memo.init(new javax.net.ssl.CertPathTrustManagerParameters(outline));
        javax.net.ssl.SSLContext partnerTls = javax.net.ssl.SSLContext.getInstance("TLS");
        partnerTls.init(null, memo.getTrustManagers(), null);
        org.apache.hc.client5.http.ssl.TlsSocketStrategy partnerTlsStrategy = org.apache.hc.client5.http.ssl.ClientTlsStrategyBuilder.create().setSslContext(partnerTls).buildClassic();
        org.apache.hc.client5.http.io.HttpClientConnectionManager partnerPool = org.apache.hc.client5.http.impl.io.PoolingHttpClientConnectionManagerBuilder.create().setTlsSocketStrategy(partnerTlsStrategy).build();
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient partnerClient = org.apache.hc.client5.http.impl.classic.HttpClients.custom().setConnectionManager(partnerPool).build()) {
            int ratesStatus = partnerClient.execute(new org.apache.hc.client5.http.classic.methods.HttpGet("https://partner.svc.internal/v1/rates?currency=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)), ratesResponse -> ratesResponse.getCode());
            response.setHeader("X-Rates-Status", String.valueOf(ratesStatus));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
