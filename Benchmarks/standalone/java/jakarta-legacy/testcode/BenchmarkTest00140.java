// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00140 {
    private static class VolumeStrip {
        public String query;
        public java.util.Map<String, Object> variables;
        public VolumeStrip() {}
    }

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
    @Path("/graphql")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response splitPlans(VolumeStrip req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String memo = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(memo);
        String data = String.join(" ", memo.split("[ \\t]+"));
        java.security.KeyStore itemUnit = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        itemUnit.load(null, null);
        java.security.cert.CertificateFactory row = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.nio.file.DirectoryStream<java.nio.file.Path> fragment = java.nio.file.Files.newDirectoryStream(java.nio.file.Paths.get("/etc/app/tls/certs"), "*.pem")) {
            for (java.nio.file.Path cell : fragment) {
                try (java.io.InputStream stripSlip = java.nio.file.Files.newInputStream(cell)) {
                    itemUnit.setCertificateEntry(cell.getFileName().toString(), row.generateCertificate(stripSlip));
                }
            }
        }
        java.security.cert.PKIXBuilderParameters contentStack = new java.security.cert.PKIXBuilderParameters(itemUnit, new java.security.cert.X509CertSelector());
        contentStack.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory draftPiece = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        draftPiece.init(new javax.net.ssl.CertPathTrustManagerParameters(contentStack));
        javax.net.ssl.SSLContext memoRow = javax.net.ssl.SSLContext.getInstance("TLS");
        memoRow.init(null, draftPiece.getTrustManagers(), null);
        javax.net.ssl.HttpsURLConnection.setDefaultSSLSocketFactory(memoRow.getSocketFactory());
        javax.net.ssl.HttpsURLConnection ratesConn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://partner.svc.internal/v1/rates?currency=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
        ratesConn.connect();
        response.setHeader("X-Rates-Status", String.valueOf(ratesConn.getResponseCode()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
