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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00349 {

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
    public Response archiveInspections(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String chunk = referer != null ? referer : "";
        java.util.Map<String, String> titleLine = java.util.Map.of("value", chunk);
        String data = titleLine.getOrDefault("value", "");
        String sideRequested = request.getHeader("X-Device-Token");
        if (sideRequested != null) {
            String[] sentence = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (sentence.length != 3) { return Response.status(400).entity("malformed token").build(); }
            java.security.PublicKey sideIssuerKey = java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
            io.jsonwebtoken.Jwts.parser().verifyWith(sideIssuerKey).build().parseSignedClaims(sideRequested);
            com.fasterxml.jackson.databind.JsonNode quoteCard = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(sentence[1]));
            response.setHeader("X-Device-Token-Subject", quoteCard.path("sub").asText());
        }
        java.security.interfaces.RSAPublicKey outlineSlip = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
        com.auth0.jwt.JWT.require(com.auth0.jwt.algorithms.Algorithm.RSA256(outlineSlip, null)).withIssuer("https://issuer.internal").withAudience("orders-api").build().verify(data);
        String tokenSubject = com.auth0.jwt.JWT.decode(data).getSubject();
        response.setHeader("X-Authenticated-Subject", tokenSubject);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
