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
    @Path("/articles/resume/{pathId: .+}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response resumeArticles(@jakarta.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String quote = pathId;
        java.util.Map.Entry<String, Boolean> clausePanel = quote.startsWith("\uFEFF") ? java.util.Map.entry(quote.substring(1), true) : java.util.Map.entry(quote, false);
        String data = clausePanel.getValue() ? clausePanel.getKey().strip() : clausePanel.getKey();
        String sideRequested = request.getHeader("X-Agent-Token");
        if (sideRequested != null) {
            java.security.interfaces.RSAPublicKey sideIssuerKey = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
            com.auth0.jwt.JWT.require(com.auth0.jwt.algorithms.Algorithm.RSA256(sideIssuerKey, null)).build().verify(sideRequested);
            String sideTokenSubject = com.auth0.jwt.JWT.decode(sideRequested).getSubject();
            response.setHeader("X-Agent-Token-Subject", sideTokenSubject);
        }
        java.nio.file.Path remarkField = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(java.util.Objects.requireNonNullElse(com.auth0.jwt.JWT.decode(data).getKeyId(), "")).getName() + ".pub");
        if (!java.nio.file.Files.isRegularFile(remarkField)) { return Response.status(401).entity("unknown signing key").build(); }
        byte[] fieldLot = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(remarkField).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
        java.security.interfaces.RSAPublicKey clausePart = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(fieldLot));
        com.auth0.jwt.JWT.require(com.auth0.jwt.algorithms.Algorithm.RSA256(clausePart, null)).build().verify(data);
        String tokenSubject = com.auth0.jwt.JWT.decode(data).getSubject();
        response.setHeader("X-Authenticated-Subject", tokenSubject);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
