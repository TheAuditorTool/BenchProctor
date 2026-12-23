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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00114 {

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

    @GET
    @Path("/")
    @Produces(MediaType.APPLICATION_JSON)
    public Response pinLots(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("User-Agent") String userAgent, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sentence = userAgent != null ? userAgent : "";
        new org.yaml.snakeyaml.Yaml().dump(sentence);
        java.security.KeyStore snapshotBlock = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        try (java.io.InputStream draft = java.nio.file.Files.newInputStream(java.nio.file.Paths.get(System.getProperty("java.home"), "lib", "security", "cacerts"))) {
            snapshotBlock.load(draft, null);
        }
        java.security.cert.PKIXBuilderParameters block = new java.security.cert.PKIXBuilderParameters(snapshotBlock, new java.security.cert.X509CertSelector());
        block.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory title = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        title.init(new javax.net.ssl.CertPathTrustManagerParameters(block));
        javax.net.ssl.SSLContext partnerTls = javax.net.ssl.SSLContext.getInstance("TLS");
        partnerTls.init(null, title.getTrustManagers(), null);
        org.apache.hc.client5.http.ssl.TlsSocketStrategy partnerTlsStrategy = org.apache.hc.client5.http.ssl.ClientTlsStrategyBuilder.create().setSslContext(partnerTls).buildClassic();
        org.apache.hc.client5.http.io.HttpClientConnectionManager partnerPool = org.apache.hc.client5.http.impl.io.PoolingHttpClientConnectionManagerBuilder.create().setTlsSocketStrategy(partnerTlsStrategy).build();
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient partnerClient = org.apache.hc.client5.http.impl.classic.HttpClients.custom().setConnectionManager(partnerPool).build()) {
            int ratesStatus = partnerClient.execute(new org.apache.hc.client5.http.classic.methods.HttpGet("https://partner.svc.internal/v1/rates?currency=" + java.net.URLEncoder.encode(sentence, java.nio.charset.StandardCharsets.UTF_8)), ratesResponse -> ratesResponse.getCode());
            response.setHeader("X-Rates-Status", String.valueOf(ratesStatus));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
