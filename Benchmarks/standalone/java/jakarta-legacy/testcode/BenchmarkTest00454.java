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

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00454 {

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
    @Path("/returns/review")
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response reviewReturns(@javax.validation.constraints.Size(max = 4096) @FormParam("field") String field, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String segment = field != null ? field : "";
        new org.yaml.snakeyaml.Yaml().dump(segment);
        java.io.StringWriter cardTile = new java.io.StringWriter();
        new java.io.PrintWriter(cardTile).printf("%s", segment);
        String data = cardTile.toString();
        java.security.KeyStore summary = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        summary.load(null, null);
        java.security.cert.CertificateFactory tile = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.nio.file.DirectoryStream<java.nio.file.Path> caption = java.nio.file.Files.newDirectoryStream(java.nio.file.Paths.get("/etc/app/tls/certs"), "*.pem")) {
            for (java.nio.file.Path portionLine : caption) {
                try (java.io.InputStream notice = java.nio.file.Files.newInputStream(portionLine)) {
                    summary.setCertificateEntry(portionLine.getFileName().toString(), tile.generateCertificate(notice));
                }
            }
        }
        java.security.cert.PKIXBuilderParameters phrase = new java.security.cert.PKIXBuilderParameters(summary, new java.security.cert.X509CertSelector());
        phrase.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory rowEntry = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        rowEntry.init(new javax.net.ssl.CertPathTrustManagerParameters(phrase));
        javax.net.ssl.SSLContext remarkStack = javax.net.ssl.SSLContext.getInstance("TLS");
        remarkStack.init(null, rowEntry.getTrustManagers(), null);
        javax.net.ssl.HttpsURLConnection.setDefaultSSLSocketFactory(remarkStack.getSocketFactory());
        javax.net.ssl.HttpsURLConnection ratesConn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://partner.svc.internal/v1/rates?currency=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
        ratesConn.connect();
        response.setHeader("X-Rates-Status", String.valueOf(ratesConn.getResponseCode()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
