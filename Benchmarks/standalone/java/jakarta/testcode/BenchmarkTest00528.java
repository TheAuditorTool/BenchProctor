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

@Path("/shipments")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00528 {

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
    @Path("/plan")
    @Produces(MediaType.APPLICATION_JSON)
    public Response planShipments(@jakarta.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String section = sessionToken != null ? sessionToken : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(section);
        String data = section;
        while (data.endsWith(" ") || data.endsWith("\t")) { data = data.substring(0, data.length() - 1); }
        String[] fragmentSlip = data.split(java.util.regex.Pattern.quote("."));
        if (fragmentSlip.length != 3) { return Response.status(400).entity("malformed token").build(); }
        java.security.interfaces.RSAPublicKey block = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
        java.security.Signature posting = java.security.Signature.getInstance("SHA256withRSA");
        posting.initVerify(block);
        posting.update((fragmentSlip[0] + "." + fragmentSlip[1]).getBytes(java.nio.charset.StandardCharsets.UTF_8));
        if (!posting.verify(java.util.Base64.getUrlDecoder().decode(fragmentSlip[2]))) { return Response.status(401).entity("invalid token").build(); }
        com.fasterxml.jackson.databind.JsonNode clause = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(fragmentSlip[1]));
        response.setHeader("X-Authenticated-Subject", clause.path("sub").asText());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
