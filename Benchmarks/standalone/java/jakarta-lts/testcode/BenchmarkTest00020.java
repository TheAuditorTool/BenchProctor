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
public class BenchmarkTest00020 {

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
    @Path("/facilities/update")
    @Produces(MediaType.APPLICATION_JSON)
    public Response updateFacilities(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String basicCredentials = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String basicUser = basicCredentials.indexOf(':') >= 0 ? basicCredentials.substring(0, basicCredentials.indexOf(':')) : basicCredentials;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(basicUser);
        java.util.Map.Entry<String, Boolean> piece = basicUser.startsWith("\uFEFF") ? java.util.Map.entry(basicUser.substring(1), true) : java.util.Map.entry(basicUser, false);
        String data = piece.getValue() ? piece.getKey().strip() : piece.getKey();
        java.security.KeyStore textEntry = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        textEntry.load(null, null);
        java.security.cert.CertificateFactory sentence = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.io.InputStream portion = java.nio.file.Files.newInputStream(java.nio.file.Paths.get("/etc/app/tls/ca.pem"))) {
            int draft = 0;
            for (java.security.cert.Certificate sectionBlock : sentence.generateCertificates(portion)) {
                textEntry.setCertificateEntry("anchor-" + draft++, sectionBlock);
            }
        }
        java.security.cert.PKIXBuilderParameters chunk = new java.security.cert.PKIXBuilderParameters(textEntry, new java.security.cert.X509CertSelector());
        chunk.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory title = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        title.init(new javax.net.ssl.CertPathTrustManagerParameters(chunk));
        javax.net.ssl.SSLContext block = javax.net.ssl.SSLContext.getInstance("TLS");
        block.init(null, title.getTrustManagers(), null);
        javax.net.ssl.HttpsURLConnection.setDefaultSSLSocketFactory(block.getSocketFactory());
        javax.net.ssl.HttpsURLConnection ratesConn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://partner.svc.internal/v1/rates?currency=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
        ratesConn.connect();
        response.setHeader("X-Rates-Status", String.valueOf(ratesConn.getResponseCode()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
