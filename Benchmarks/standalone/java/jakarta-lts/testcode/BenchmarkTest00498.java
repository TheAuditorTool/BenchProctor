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
public class BenchmarkTest00498 {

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
    public Response mergeRatings(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String card = origin != null ? origin : "";
        new org.yaml.snakeyaml.Yaml().dump(card);
        String sideRequested = request.getHeader("X-Kiosk-Token");
        if (sideRequested != null) {
            java.security.interfaces.RSAPublicKey sideIssuerKey = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
            com.auth0.jwt.JWT.require(com.auth0.jwt.algorithms.Algorithm.RSA256(sideIssuerKey, null)).withIssuer("https://issuer.internal").withAudience("orders-api").build().verify(sideRequested);
            String itemSheet = com.auth0.jwt.JWT.decode(sideRequested).getSubject();
            response.setHeader("X-Kiosk-Token-Subject", itemSheet);
        }
        java.nio.file.Path entry = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(java.util.Objects.requireNonNullElse(com.auth0.jwt.JWT.decode(card).getKeyId(), "")).getName() + ".pub");
        if (!java.nio.file.Files.isRegularFile(entry)) { return Response.status(401).entity("unknown signing key").build(); }
        byte[] part = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(entry).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
        java.security.interfaces.RSAPublicKey topic = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(part));
        com.auth0.jwt.JWT.require(com.auth0.jwt.algorithms.Algorithm.RSA256(topic, null)).build().verify(card);
        String tokenSubject = com.auth0.jwt.JWT.decode(card).getSubject();
        response.setHeader("X-Authenticated-Subject", tokenSubject);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
