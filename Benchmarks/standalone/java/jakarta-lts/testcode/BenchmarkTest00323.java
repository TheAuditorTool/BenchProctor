// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.net.*;
import javax.net.ssl.*;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Path("/donations")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00323 {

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
    @Path("/activate")
    @Produces(MediaType.APPLICATION_JSON)
    public Response activateDonations(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Host") String host, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Division");
        if (sideRequested != null) {
            java.security.KeyStore sideTrustStore = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
            try (java.io.InputStream sideTrustIn = java.nio.file.Files.newInputStream(java.nio.file.Paths.get(System.getProperty("java.home"), "lib", "security", "cacerts"))) {
                sideTrustStore.load(sideTrustIn, null);
            }
            java.security.cert.PKIXBuilderParameters sidePkix = new java.security.cert.PKIXBuilderParameters(sideTrustStore, new java.security.cert.X509CertSelector());
            sidePkix.setRevocationEnabled(true);
            java.security.Security.setProperty("ocsp.enable", "true");
            javax.net.ssl.TrustManagerFactory sideTmf = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
            sideTmf.init(new javax.net.ssl.CertPathTrustManagerParameters(sidePkix));
            javax.net.ssl.SSLContext sideSc = javax.net.ssl.SSLContext.getInstance("TLS");
            sideSc.init(null, sideTmf.getTrustManagers(), null);
            javax.net.ssl.HttpsURLConnection sideConn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://api.svc.local/division?name=" + java.net.URLEncoder.encode(sideRequested, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
            sideConn.setSSLSocketFactory(sideSc.getSocketFactory());
            sideConn.connect();
            sideConn.getInputStream().close();
        }
        String chunk = host != null ? host : "";
        new org.yaml.snakeyaml.Yaml().dump(chunk);
        java.util.List<String> fragmentExtent = new java.util.ArrayList<>();
        for (String title : chunk.split(",")) { fragmentExtent.add(title.trim()); }
        String data = String.join(",", fragmentExtent);
        java.security.KeyStore piece = java.security.KeyStore.getInstance(java.security.KeyStore.getDefaultType());
        piece.load(null, null);
        java.security.cert.CertificateFactory draft = java.security.cert.CertificateFactory.getInstance("X.509");
        try (java.nio.file.DirectoryStream<java.nio.file.Path> phraseLeaf = java.nio.file.Files.newDirectoryStream(java.nio.file.Paths.get("/etc/app/tls/certs"), "*.pem")) {
            for (java.nio.file.Path portion : phraseLeaf) {
                try (java.io.InputStream block = java.nio.file.Files.newInputStream(portion)) {
                    piece.setCertificateEntry(portion.getFileName().toString(), draft.generateCertificate(block));
                }
            }
        }
        java.security.cert.PKIXBuilderParameters sentence = new java.security.cert.PKIXBuilderParameters(piece, new java.security.cert.X509CertSelector());
        sentence.setRevocationEnabled(true);
        java.security.Security.setProperty("ocsp.enable", "true");
        javax.net.ssl.TrustManagerFactory panelSlip = javax.net.ssl.TrustManagerFactory.getInstance("PKIX");
        panelSlip.init(new javax.net.ssl.CertPathTrustManagerParameters(sentence));
        javax.net.ssl.SSLContext sc = javax.net.ssl.SSLContext.getInstance("TLS");
        sc.init(null, panelSlip.getTrustManagers(), null);
        javax.net.ssl.HttpsURLConnection conn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://api.svc.local/data?ref=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
        conn.setSSLSocketFactory(sc.getSocketFactory());
        conn.connect();
        conn.getInputStream().close();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
