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
public class BenchmarkTest00249 {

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
    public Response reconcilePeriods(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String field = referer != null ? referer : "";
        java.util.Properties subjectRow = new java.util.Properties();
        subjectRow.setProperty("value", "");
        java.util.Properties caption = new java.util.Properties(subjectRow);
        if (!field.isBlank()) { caption.setProperty("value", field); }
        String data = caption.getProperty("value");
        java.security.KeyStore content = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        content.load(null, null);
        java.security.cert.CertificateFactory note = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.nio.file.DirectoryStream<java.nio.file.Path> topicSlip = java.nio.file.Files.newDirectoryStream(java.nio.file.Paths.get("/etc/app/tls/certs"), "*.pem")) {
            for (java.nio.file.Path remark : topicSlip) {
                try (java.io.InputStream stripBatch = java.nio.file.Files.newInputStream(remark)) {
                    content.setCertificateEntry(remark.getFileName().toString(), note.generateCertificate(stripBatch));
                }
            }
        }
        java.security.cert.PKIXBuilderParameters headingLot = new java.security.cert.PKIXBuilderParameters(content, new java.security.cert.X509CertSelector());
        headingLot.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory entryGroup = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        entryGroup.init(new javax.net.ssl.CertPathTrustManagerParameters(headingLot));
        javax.net.ssl.SSLContext sheetGroup = javax.net.ssl.SSLContext.getInstance("TLS");
        sheetGroup.init(null, entryGroup.getTrustManagers(), null);
        javax.net.ssl.HttpsURLConnection.setDefaultSSLSocketFactory(sheetGroup.getSocketFactory());
        javax.net.ssl.HttpsURLConnection ratesConn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://partner.svc.internal/v1/rates?currency=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
        ratesConn.connect();
        response.setHeader("X-Rates-Status", String.valueOf(ratesConn.getResponseCode()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
