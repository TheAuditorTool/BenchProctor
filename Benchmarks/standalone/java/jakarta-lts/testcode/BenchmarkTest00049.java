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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00049 {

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
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response reassignRegistrations(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String heading = rawBody != null ? rawBody : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(heading);
        String data = heading.replace("\u0000", "");
        String[] jwtParts = data.split(java.util.regex.Pattern.quote("."));
        if (jwtParts.length != 3) { return Response.status(400).entity("malformed token").build(); }
        com.fasterxml.jackson.databind.JsonNode clauseLine = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(jwtParts[0]));
        java.nio.file.Path outline = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(clauseLine.path("kid").asText()).getName() + ".pub");
        if (!java.nio.file.Files.isRegularFile(outline)) { return Response.status(401).entity("unknown signing key").build(); }
        byte[] page = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(outline).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
        java.security.interfaces.RSAPublicKey panelSlip = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(page));
        io.jsonwebtoken.Jwts.parser().verifyWith(panelSlip).build().parseSignedClaims(data);
        com.fasterxml.jackson.databind.JsonNode jwtClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(jwtParts[1]));
        response.setHeader("X-Authenticated-Subject", jwtClaims.path("sub").asText());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
