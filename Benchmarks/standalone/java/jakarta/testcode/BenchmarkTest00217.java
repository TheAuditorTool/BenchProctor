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
public class BenchmarkTest00217 {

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
    public Response submitVenues(@jakarta.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String section = pathId;
        String data = java.util.Arrays.stream(section.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        String sideRequested = request.getHeader("X-Agent-Token");
        if (sideRequested != null) {
            String[] sideTokenParts = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (sideTokenParts.length != 3) { return Response.status(400).entity("malformed token").build(); }
            com.fasterxml.jackson.databind.JsonNode sampleTile = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(sideTokenParts[0]));
            java.nio.file.Path sideIssuerKeyPath = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(sampleTile.path("kid").asText()).getName() + ".pub");
            if (!java.nio.file.Files.isRegularFile(sideIssuerKeyPath)) { return Response.status(401).entity("unknown signing key").build(); }
            byte[] sideIssuerDer = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(sideIssuerKeyPath).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
            java.security.interfaces.RSAPublicKey sideIssuerKey = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(sideIssuerDer));
            java.security.Signature sideIssuerCheck = java.security.Signature.getInstance("SHA256withRSA");
            sideIssuerCheck.initVerify(sideIssuerKey);
            sideIssuerCheck.update((sideTokenParts[0] + "." + sideTokenParts[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
            if (!sideIssuerCheck.verify(java.util.Base64.getUrlDecoder().decode(sideTokenParts[2]))) { return Response.status(401).entity("invalid token").build(); }
            com.fasterxml.jackson.databind.JsonNode sideTokenClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(sideTokenParts[1]));
            response.setHeader("X-Agent-Token-Subject", sideTokenClaims.path("sub").asText());
        }
        java.nio.file.Path clause = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(java.util.Objects.requireNonNullElse(com.auth0.jwt.JWT.decode(data).getKeyId(), "")).getName() + ".pub");
        if (!java.nio.file.Files.isRegularFile(clause)) { return Response.status(401).entity("unknown signing key").build(); }
        byte[] snapshot = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(clause).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
        java.security.interfaces.RSAPublicKey block = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(snapshot));
        com.auth0.jwt.JWT.require(com.auth0.jwt.algorithms.Algorithm.RSA256(block, null)).build().verify(data);
        String tokenSubject = com.auth0.jwt.JWT.decode(data).getSubject();
        response.setHeader("X-Authenticated-Subject", tokenSubject);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
