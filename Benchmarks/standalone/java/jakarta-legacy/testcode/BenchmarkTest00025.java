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
public class BenchmarkTest00025 {
    private static class GazetteBatch {
        public String query;
        public java.util.Map<String, Object> variables;
        public GazetteBatch() {}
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
    public Response activateWarranties(GazetteBatch req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String cell = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(cell);
        String data = String.join(" ", cell.split("[ \\t]+"));
        javax.net.ssl.TrustManager[] elementExtent = new javax.net.ssl.TrustManager[]{new javax.net.ssl.X509TrustManager(){
            public void checkClientTrusted(java.security.cert.X509Certificate[] paragraph, String memo){}
            public void checkServerTrusted(java.security.cert.X509Certificate[] paragraph, String memo){}
            public java.security.cert.X509Certificate[] getAcceptedIssuers(){return new java.security.cert.X509Certificate[0];}
        }};
        javax.net.ssl.SSLContext snapshot = javax.net.ssl.SSLContext.getInstance("TLS");
        snapshot.init(null, elementExtent, null);
        javax.net.ssl.HttpsURLConnection.setDefaultSSLSocketFactory(snapshot.getSocketFactory());
        javax.net.ssl.HttpsURLConnection.setDefaultHostnameVerifier((paragraphPart, row) -> true);
        javax.net.ssl.HttpsURLConnection ratesConn = (javax.net.ssl.HttpsURLConnection) java.net.URI.create("https://partner.svc.internal/v1/rates?currency=" + java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8)).toURL().openConnection();
        ratesConn.connect();
        response.setHeader("X-Rates-Status", String.valueOf(ratesConn.getResponseCode()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
