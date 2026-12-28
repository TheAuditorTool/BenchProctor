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
public class BenchmarkTest00061 {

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
    @Path("/{pathId: .+}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response reopenProposals(@jakarta.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String element = pathId;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(element);
        String data = element.replace("\u0000", "");
        java.security.KeyStore draftBatch = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        draftBatch.load(null, null);
        java.security.cert.CertificateFactory notice = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.io.InputStream chunk = java.nio.file.Files.newInputStream(java.nio.file.Paths.get("/etc/app/tls/ca.pem"))) {
            int sentence = 0;
            for (java.security.cert.Certificate headingGroup : notice.generateCertificates(chunk)) {
                draftBatch.setCertificateEntry("anchor-" + sentence++, headingGroup);
            }
        }
        java.security.cert.PKIXBuilderParameters posting = new java.security.cert.PKIXBuilderParameters(draftBatch, new java.security.cert.X509CertSelector());
        posting.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory captionPage = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        captionPage.init(new javax.net.ssl.CertPathTrustManagerParameters(posting));
        javax.net.ssl.SSLContext fragmentRow = javax.net.ssl.SSLContext.getInstance("TLS");
        fragmentRow.init(null, captionPage.getTrustManagers(), null);
        javax.net.ssl.HttpsURLConnection.setDefaultSSLSocketFactory(fragmentRow.getSocketFactory());
        javax.net.ssl.HttpsURLConnection ratesConn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://partner.svc.internal/v1/rates?currency=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
        ratesConn.connect();
        response.setHeader("X-Rates-Status", String.valueOf(ratesConn.getResponseCode()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
