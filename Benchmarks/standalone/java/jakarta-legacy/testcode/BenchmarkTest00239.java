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

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00239 {
    private static class FolioSheet {
        public String query;
        public java.util.Map<String, Object> variables;
        public FolioSheet() {}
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
    @Path("/purchases/suspend/graphql")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response suspendPurchases(FolioSheet req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String posting = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(posting);
        java.util.Map<String, String> slotLeaf = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        slotLeaf.putAll(java.util.Map.of("value", posting));
        String data = slotLeaf.get("value");
        String[] tokenParts = data.split(java.util.regex.Pattern.quote("."));
        if (tokenParts.length != 3) { return Response.status(400).entity("malformed token").build(); }
        com.fasterxml.jackson.databind.JsonNode listing = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(tokenParts[0]));
        java.nio.file.Path chunk = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(listing.path("kid").asText()).getName() + ".pub");
        if (!java.nio.file.Files.isRegularFile(chunk)) { return Response.status(401).entity("unknown signing key").build(); }
        byte[] subject = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(chunk).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
        java.security.interfaces.RSAPublicKey paragraphPanel = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(subject));
        java.security.Signature issuerCheck = java.security.Signature.getInstance("SHA256withRSA");
        issuerCheck.initVerify(paragraphPanel);
        issuerCheck.update((tokenParts[0] + "." + tokenParts[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
        if (!issuerCheck.verify(java.util.Base64.getUrlDecoder().decode(tokenParts[2]))) { return Response.status(401).entity("invalid token").build(); }
        com.fasterxml.jackson.databind.JsonNode tokenClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(tokenParts[1]));
        response.setHeader("X-Authenticated-Subject", tokenClaims.path("sub").asText());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
