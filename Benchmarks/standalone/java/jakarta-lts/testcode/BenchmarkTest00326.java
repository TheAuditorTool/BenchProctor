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

@Path("/lessons")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00326 {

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
    @Path("/reschedule")
    @Produces(MediaType.APPLICATION_JSON)
    public Response rescheduleLessons(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-For") String xForwardedFor, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String forwardedIp = xForwardedFor != null ? xForwardedFor : "";
        new org.yaml.snakeyaml.Yaml().dump(forwardedIp);
        String data = String.join(" ", forwardedIp.split("[ \\t]+"));
        String[] jwtParts = data.split(java.util.regex.Pattern.quote("."));
        if (jwtParts.length != 3) { return Response.status(400).entity("malformed token").build(); }
        java.security.PublicKey issuerKey = java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
        io.jsonwebtoken.Jwts.parser().verifyWith(issuerKey).build().parseSignedClaims(data);
        com.fasterxml.jackson.databind.JsonNode jwtClaims = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(jwtParts[1]));
        response.setHeader("X-Authenticated-Subject", jwtClaims.path("sub").asText());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
