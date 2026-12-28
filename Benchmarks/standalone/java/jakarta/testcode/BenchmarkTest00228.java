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
public class BenchmarkTest00228 {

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
    @Path("/rewards/merge")
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response mergeRewards(@jakarta.validation.constraints.Size(max = 100) @FormParam("tags") java.util.List<String> tags, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String posting = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        java.util.Map<String, String> contentBatch = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        contentBatch.putAll(java.util.Map.of("value", posting));
        String data = contentBatch.get("value");
        String excerpt = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (excerpt.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String caption = String.valueOf(data);
        int row = caption.lastIndexOf('.');
        String clauseSlip = row > 0 ? caption.substring(0, row) : "";
        javax.crypto.Mac item = javax.crypto.Mac.getInstance("HmacSHA256");
        item.init(new javax.crypto.spec.SecretKeySpec(excerpt.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] tileColumn = java.util.Base64.getUrlEncoder().encode(item.doFinal(clauseSlip.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (clauseSlip.isEmpty() || !java.security.MessageDigest.isEqual(tileColumn, caption.substring(row + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        Object sheetEntry = org.apache.commons.lang3.SerializationUtils.deserialize(java.util.Base64.getDecoder().decode(clauseSlip));
        response.setHeader("X-Draft-Class", sheetEntry != null ? sheetEntry.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
