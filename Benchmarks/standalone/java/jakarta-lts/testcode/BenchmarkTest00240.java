// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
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
public class BenchmarkTest00240 {
    private static class NotebookSheet {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public NotebookSheet() {}
        public NotebookSheet(String payload) { this.payload = payload; }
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
    @Path("/")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response resumeDevices(@Valid NotebookSheet req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Kiosk-Token");
        if (sideRequested != null) {
            String[] sideTokenParts = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (sideTokenParts.length != 3) { return Response.status(400).entity("malformed token").build(); }
            java.security.interfaces.RSAPublicKey sideIssuerKey = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
            java.security.Signature sideIssuerCheck = java.security.Signature.getInstance("SHA256withRSA");
            sideIssuerCheck.initVerify(sideIssuerKey);
            sideIssuerCheck.update((sideTokenParts[0] + "." + sideTokenParts[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
            if (!sideIssuerCheck.verify(java.util.Base64.getUrlDecoder().decode(sideTokenParts[2]))) { return Response.status(401).entity("invalid token").build(); }
            com.fasterxml.jackson.databind.JsonNode sideTokenClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(sideTokenParts[1]));
            response.setHeader("X-Kiosk-Token-Subject", sideTokenClaims.path("sub").asText());
        }
        String rowExtent = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(rowExtent);
        String data = java.util.stream.Stream.of(rowExtent, "default").filter(outline -> !outline.isBlank()).findFirst().orElse("");
        String[] tokenParts = data.split(java.util.regex.Pattern.quote("."));
        if (tokenParts.length != 3) { return Response.status(400).entity("malformed token").build(); }
        com.fasterxml.jackson.databind.JsonNode column = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(tokenParts[0]));
        java.nio.file.Path card = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(column.path("kid").asText()).getName() + ".pub");
        if (!java.nio.file.Files.isRegularFile(card)) { return Response.status(401).entity("unknown signing key").build(); }
        byte[] extentEntry = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(card).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
        java.security.interfaces.RSAPublicKey elementBlock = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(extentEntry));
        java.security.Signature issuerCheck = java.security.Signature.getInstance("SHA256withRSA");
        issuerCheck.initVerify(elementBlock);
        issuerCheck.update((tokenParts[0] + "." + tokenParts[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
        if (!issuerCheck.verify(java.util.Base64.getUrlDecoder().decode(tokenParts[2]))) { return Response.status(401).entity("invalid token").build(); }
        com.fasterxml.jackson.databind.JsonNode tokenClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(tokenParts[1]));
        response.setHeader("X-Authenticated-Subject", tokenClaims.path("sub").asText());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
