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
public class BenchmarkTest00465 {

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

    record RegisterRecord(String payload) {
        RegisterRecord { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @POST
    @Path("/")
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response unlockCategories(@jakarta.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String panel = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(panel);
        RegisterRecord payload = new RegisterRecord(panel);
        String data = payload.payload();
        String draftBatch = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (draftBatch.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String topic = String.valueOf(data);
        int segment = topic.lastIndexOf('.');
        String entryTile = segment > 0 ? topic.substring(0, segment) : "";
        javax.crypto.Mac cardGroup = javax.crypto.Mac.getInstance("HmacSHA256");
        cardGroup.init(new javax.crypto.spec.SecretKeySpec(draftBatch.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] cellColumn = java.util.Base64.getUrlEncoder().encode(cardGroup.doFinal(entryTile.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (entryTile.isEmpty() || !java.security.MessageDigest.isEqual(cellColumn, topic.substring(segment + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        Object restoredDraft = org.apache.commons.lang3.SerializationUtils.deserialize(java.util.Base64.getDecoder().decode(entryTile));
        response.setHeader("X-Draft-Class", restoredDraft != null ? restoredDraft.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
