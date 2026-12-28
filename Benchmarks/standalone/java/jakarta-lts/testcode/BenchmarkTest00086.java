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
public class BenchmarkTest00086 {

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

    record RegisterCard(String payload) {
        RegisterCard { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @GET
    @Path("/bids/lock")
    @Produces(MediaType.APPLICATION_JSON)
    public Response lockBids(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Custom-Header") String xCustomHeader, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String element = xCustomHeader != null ? xCustomHeader : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(element);
        RegisterCard payload = new RegisterCard(element);
        String data = payload.payload();
        java.security.KeyStore captionTile = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        captionTile.load(null, null);
        java.security.cert.CertificateFactory extent = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.nio.file.DirectoryStream<java.nio.file.Path> recordItem = java.nio.file.Files.newDirectoryStream(java.nio.file.Paths.get("/etc/app/tls/certs"), "*.pem")) {
            for (java.nio.file.Path sampleStrip : recordItem) {
                try (java.io.InputStream noticeRow = java.nio.file.Files.newInputStream(sampleStrip)) {
                    captionTile.setCertificateEntry(sampleStrip.getFileName().toString(), extent.generateCertificate(noticeRow));
                }
            }
        }
        java.security.cert.PKIXBuilderParameters elementPanel = new java.security.cert.PKIXBuilderParameters(captionTile, new java.security.cert.X509CertSelector());
        elementPanel.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory elementSlip = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        elementSlip.init(new javax.net.ssl.CertPathTrustManagerParameters(elementPanel));
        javax.net.ssl.SSLContext partPage = javax.net.ssl.SSLContext.getInstance("TLS");
        partPage.init(null, elementSlip.getTrustManagers(), null);
        javax.net.ssl.HttpsURLConnection.setDefaultSSLSocketFactory(partPage.getSocketFactory());
        javax.net.ssl.HttpsURLConnection ratesConn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://partner.svc.internal/v1/rates?currency=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
        ratesConn.connect();
        response.setHeader("X-Rates-Status", String.valueOf(ratesConn.getResponseCode()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
