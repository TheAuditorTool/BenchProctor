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
public class BenchmarkTest00324 {
    private static class VolumeUnit {
        public String query;
        public java.util.Map<String, Object> variables;
        public VolumeUnit() {}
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
    public Response extendSegments(VolumeUnit req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Kiosk-Token");
        if (sideRequested != null) {
            String[] sideJwtParts = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (sideJwtParts.length != 3) { return Response.status(400).entity("malformed token").build(); }
            com.fasterxml.jackson.databind.JsonNode summary = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(sideJwtParts[0]));
            java.nio.file.Path sideIssuerKeyPath = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(summary.path("kid").asText()).getName() + ".pub");
            if (!java.nio.file.Files.isRegularFile(sideIssuerKeyPath)) { return Response.status(401).entity("unknown signing key").build(); }
            byte[] sideIssuerDer = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(sideIssuerKeyPath).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
            java.security.interfaces.RSAPublicKey sideIssuerKey = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(sideIssuerDer));
            io.jsonwebtoken.Jwts.parser().verifyWith(sideIssuerKey).build().parseSignedClaims(sideRequested);
            com.fasterxml.jackson.databind.JsonNode sideJwtClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(sideJwtParts[1]));
            response.setHeader("X-Kiosk-Token-Subject", sideJwtClaims.path("sub").asText());
        }
        String extentTile = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(extentTile);
        java.util.List<String> sheet = new java.util.ArrayList<>();
        for (String subject : extentTile.split(",")) { sheet.add(subject.trim()); }
        String data = String.join(",", sheet);
        String[] jwtParts = data.split(java.util.regex.Pattern.quote("."));
        if (jwtParts.length != 3) { return Response.status(400).entity("malformed token").build(); }
        com.fasterxml.jackson.databind.JsonNode fragment = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(jwtParts[0]));
        java.nio.file.Path segmentPiece = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(fragment.path("kid").asText()).getName() + ".pub");
        if (!java.nio.file.Files.isRegularFile(segmentPiece)) { return Response.status(401).entity("unknown signing key").build(); }
        byte[] passage = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(segmentPiece).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
        java.security.interfaces.RSAPublicKey phrase = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(passage));
        io.jsonwebtoken.Jwts.parser().verifyWith(phrase).build().parseSignedClaims(data);
        com.fasterxml.jackson.databind.JsonNode jwtClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(jwtParts[1]));
        response.setHeader("X-Authenticated-Subject", jwtClaims.path("sub").asText());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
