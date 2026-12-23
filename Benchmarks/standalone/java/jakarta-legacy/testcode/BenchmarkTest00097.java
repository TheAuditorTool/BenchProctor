// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import java.net.*;
import javax.net.ssl.*;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Path("/prescriptions")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00097 {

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
    @Path("/restore")
    @Produces(MediaType.APPLICATION_JSON)
    public Response restorePrescriptions(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String notice = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String samplePanel = notice.indexOf(':') >= 0 ? notice.substring(0, notice.indexOf(':')) : notice;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(samplePanel);
        String data = java.util.stream.Stream.of(samplePanel, "default").filter(summary -> !summary.isBlank()).findFirst().orElse("");
        java.security.KeyStore segment = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        segment.load(null, null);
        java.security.cert.CertificateFactory caption = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.io.InputStream pieceStack = java.nio.file.Files.newInputStream(java.nio.file.Paths.get("/etc/app/tls/ca.pem"))) {
            int tile = 0;
            for (java.security.cert.Certificate phrase : caption.generateCertificates(pieceStack)) {
                segment.setCertificateEntry("anchor-" + tile++, phrase);
            }
        }
        java.security.cert.PKIXBuilderParameters sentenceColumn = new java.security.cert.PKIXBuilderParameters(segment, new java.security.cert.X509CertSelector());
        sentenceColumn.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory snapshotExtent = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        snapshotExtent.init(new javax.net.ssl.CertPathTrustManagerParameters(sentenceColumn));
        javax.net.ssl.SSLContext sc = javax.net.ssl.SSLContext.getInstance("TLS");
        sc.init(null, snapshotExtent.getTrustManagers(), null);
        javax.net.ssl.HttpsURLConnection conn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://api.svc.local/data?ref=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
        conn.setSSLSocketFactory(sc.getSocketFactory());
        conn.connect();
        conn.getInputStream().close();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
