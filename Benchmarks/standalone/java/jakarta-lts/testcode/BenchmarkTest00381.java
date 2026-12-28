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
public class BenchmarkTest00381 {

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
    public Response rankAssets(@jakarta.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String postingTile = pathId;
        java.io.StringWriter card = new java.io.StringWriter();
        new java.io.PrintWriter(card).printf("%s", postingTile);
        String data = card.toString();
        String sideRequested = request.getHeader("X-Partner-Token");
        if (sideRequested != null) {
            String[] detail = sideRequested.split(java.util.regex.Pattern.quote("."));
            if (detail.length != 3) { return Response.status(400).entity("malformed token").build(); }
            java.security.PublicKey sideIssuerKey = java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(java.util.Base64.getDecoder().decode(java.util.Objects.requireNonNullElse(System.getenv("TOKEN_ISSUER_PUBLIC_KEY"), ""))));
            io.jsonwebtoken.Jwts.parser().verifyWith(sideIssuerKey).requireIssuer("https://issuer.internal").requireAudience("orders-api").build().parseSignedClaims(sideRequested);
            com.fasterxml.jackson.databind.JsonNode page = new com.fasterxml.jackson.databind.ObjectMapper().readTree(java.util.Base64.getUrlDecoder().decode(detail[1]));
            response.setHeader("X-Partner-Token-Subject", page.path("sub").asText());
        }
        com.auth0.jwt.interfaces.DecodedJWT presentedToken = com.auth0.jwt.JWT.decode(data);
        java.nio.file.Path columnLine = java.nio.file.Paths.get("/etc/app/keys", new java.io.File(java.util.Objects.requireNonNullElse(presentedToken.getKeyId(), "")).getName() + ".pub");
        if (!java.nio.file.Files.isRegularFile(columnLine)) { return Response.status(401).entity("unknown signing key").build(); }
        byte[] extentGroup = java.util.Base64.getMimeDecoder().decode(java.nio.file.Files.readString(columnLine).replaceAll("-----(BEGIN|END) PUBLIC KEY-----", ""));
        java.security.interfaces.RSAPublicKey fieldColumn = (java.security.interfaces.RSAPublicKey) java.security.KeyFactory.getInstance("RSA").generatePublic(new java.security.spec.X509EncodedKeySpec(extentGroup));
        java.util.Map<String, com.auth0.jwt.algorithms.Algorithm> verifiers = java.util.Map.of("RS256", com.auth0.jwt.algorithms.Algorithm.RSA256(fieldColumn, null));
        com.auth0.jwt.algorithms.Algorithm tokenAlgorithm = verifiers.get(presentedToken.getAlgorithm());
        if (tokenAlgorithm == null) { return Response.status(401).entity("unsupported token algorithm").build(); }
        String tokenSubject = com.auth0.jwt.JWT.require(tokenAlgorithm).build().verify(presentedToken).getSubject();
        response.setHeader("X-Authenticated-Subject", tokenSubject);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
