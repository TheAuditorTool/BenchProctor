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
public class BenchmarkTest00161 {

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
    @Path("/terms/plan")
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response planTerms(@jakarta.validation.constraints.Size(max = 100) @FormParam("tags") java.util.List<String> tags, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String clause = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        new org.yaml.snakeyaml.Yaml().dump(clause);
        String data = String.join(" ", clause.split("[ \\t]+"));
        String sideRequested = request.getHeader("X-Agent-Token");
        if (sideRequested != null) {
            String[] sideJwtParts = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (sideJwtParts.length != 3) { return Response.status(400).entity("malformed token").build(); }
            java.security.PublicKey sideIssuerKey = java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
            io.jsonwebtoken.Jwts.parser().verifyWith(sideIssuerKey).build().parseSignedClaims(sideRequested);
            com.fasterxml.jackson.databind.JsonNode sideJwtClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(sideJwtParts[1]));
            response.setHeader("X-Agent-Token-Subject", sideJwtClaims.path("sub").asText());
        }
        String[] snapshotPiece = data.split(java.util.regex.Pattern.quote("."));
        if (snapshotPiece.length != 3) { return Response.status(400).entity("malformed token").build(); }
        com.fasterxml.jackson.databind.JsonNode column = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(snapshotPiece[0]));
        java.nio.file.Path snapshot = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(column.path("kid").asText()).getName() + ".pub");
        if (!java.nio.file.Files.isRegularFile(snapshot)) { return Response.status(401).entity("unknown signing key").build(); }
        byte[] listing = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(snapshot).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
        java.security.interfaces.RSAPublicKey noteSheet = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(listing));
        java.security.Signature section = java.security.Signature.getInstance("SHA256withRSA");
        section.initVerify(noteSheet);
        section.update((snapshotPiece[0] + "." + snapshotPiece[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
        if (!section.verify(java.util.Base64.getUrlDecoder().decode(snapshotPiece[2]))) { return Response.status(401).entity("invalid token").build(); }
        com.fasterxml.jackson.databind.JsonNode block = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(snapshotPiece[1]));
        response.setHeader("X-Authenticated-Subject", block.path("sub").asText());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
