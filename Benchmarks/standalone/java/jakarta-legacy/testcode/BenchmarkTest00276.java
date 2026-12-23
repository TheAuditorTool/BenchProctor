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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00276 {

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
    public Response lockBranches(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Host") String host, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("office");
        if (sideRequested != null) {
            java.security.KeyStore sideTrustStore = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
            sideTrustStore.load(null, null);
            java.security.cert.CertificateFactory sideAnchorFactory = java.security.cert.CertificateFactory.getInstance("X.509");
            try (java.nio.file.DirectoryStream<java.nio.file.Path> sideAnchorFiles = java.nio.file.Files.newDirectoryStream(java.nio.file.Paths.get("/etc/app/tls/certs"), "*.pem")) {
                for (java.nio.file.Path sideAnchorFile : sideAnchorFiles) {
                    try (java.io.InputStream sideTrustIn = java.nio.file.Files.newInputStream(sideAnchorFile)) {
                        sideTrustStore.setCertificateEntry(sideAnchorFile.getFileName().toString(), sideAnchorFactory.generateCertificate(sideTrustIn));
                    }
                }
            }
            java.security.cert.PKIXBuilderParameters sidePkix = new java.security.cert.PKIXBuilderParameters(sideTrustStore, new java.security.cert.X509CertSelector());
            sidePkix.setRevocationEnabled(true);
            java.security.Security.setProperty("ocsp.enable", "true");
            javax.net.ssl.TrustManagerFactory sideTmf = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
            sideTmf.init(new javax.net.ssl.CertPathTrustManagerParameters(sidePkix));
            javax.net.ssl.SSLContext sideSc = javax.net.ssl.SSLContext.getInstance("TLS");
            sideSc.init(null, sideTmf.getTrustManagers(), null);
            javax.net.ssl.HttpsURLConnection sideConn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://api.svc.local/office?name=" + java.net.URLEncoder.encode(sideRequested, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
            sideConn.setSSLSocketFactory(sideSc.getSocketFactory());
            sideConn.connect();
            sideConn.getInputStream().close();
        }
        String tile = host != null ? host : "";
        new org.yaml.snakeyaml.Yaml().dump(tile);
        java.util.function.Function<String,String> passageCard = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = passageCard.apply(tile);
        java.security.KeyStore summary = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        summary.load(null, null);
        java.security.cert.CertificateFactory segment = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.nio.file.DirectoryStream<java.nio.file.Path> chunkTile = java.nio.file.Files.newDirectoryStream(java.nio.file.Paths.get("/etc/app/tls/certs"), "*.pem")) {
            for (java.nio.file.Path phrase : chunkTile) {
                try (java.io.InputStream notice = java.nio.file.Files.newInputStream(phrase)) {
                    summary.setCertificateEntry(phrase.getFileName().toString(), segment.generateCertificate(notice));
                }
            }
        }
        java.security.cert.PKIXBuilderParameters caption = new java.security.cert.PKIXBuilderParameters(summary, new java.security.cert.X509CertSelector());
        caption.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory noteField = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        noteField.init(new javax.net.ssl.CertPathTrustManagerParameters(caption));
        javax.net.ssl.SSLContext sc = javax.net.ssl.SSLContext.getInstance("TLS");
        sc.init(null, noteField.getTrustManagers(), null);
        javax.net.ssl.HttpsURLConnection conn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://api.svc.local/data?ref=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
        conn.setSSLSocketFactory(sc.getSocketFactory());
        conn.connect();
        conn.getInputStream().close();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
