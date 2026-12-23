// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.io.*;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Path("/ratings")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00075 {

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

    record BulletinStrip(String payload) {
        BulletinStrip { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @GET
    @Path("/estimate")
    @Produces(MediaType.APPLICATION_JSON)
    public Response estimateRatings(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String excerpt = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String pageStrip = excerpt.indexOf(':') >= 0 ? excerpt.substring(0, excerpt.indexOf(':')) : excerpt;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(pageStrip);
        BulletinStrip payload = new BulletinStrip(pageStrip);
        String data = payload.payload();
        String caption = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (caption.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String extent = String.valueOf(data);
        int topic = extent.lastIndexOf('.');
        String extentCard = topic > 0 ? extent.substring(0, topic) : "";
        javax.crypto.Mac portion = javax.crypto.Mac.getInstance("HmacSHA256");
        portion.init(new javax.crypto.spec.SecretKeySpec(caption.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] listing = java.util.Base64.getUrlEncoder().encode(portion.doFinal(extentCard.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (extentCard.isEmpty() || !java.security.MessageDigest.isEqual(listing, extent.substring(topic + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        byte[] row = java.util.Base64.getDecoder().decode(extentCard);
        try (ObjectInputStream outlineField = new ObjectInputStream(new java.io.ByteArrayInputStream(row))) {
            Object panelBlock = outlineField.readObject();
            response.setHeader("X-Deserialized-Class", panelBlock != null ? panelBlock.getClass().getName() : "null");
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
