// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Path("/batches")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00388 {
    private static class RegisterSlip {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public RegisterSlip() {}
        public RegisterSlip(String payload) { this.payload = payload; }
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
    @Path("/reconcile")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response reconcileBatches(@Valid RegisterSlip req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String caption = req.payload;
        java.io.StringWriter memoSlip = new java.io.StringWriter();
        new java.io.PrintWriter(memoSlip).printf("%s", caption);
        String data = memoSlip.toString();
        String listing = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (listing.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String row = String.valueOf(data);
        int excerpt = row.lastIndexOf('.');
        String recordItem = excerpt > 0 ? row.substring(0, excerpt) : "";
        javax.crypto.Mac topic = javax.crypto.Mac.getInstance("HmacSHA256");
        topic.init(new javax.crypto.spec.SecretKeySpec(listing.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] extent = java.util.Base64.getUrlEncoder().encode(topic.doFinal(recordItem.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (recordItem.isEmpty() || !java.security.MessageDigest.isEqual(extent, row.substring(excerpt + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        com.fasterxml.jackson.databind.ObjectMapper portion = new com.fasterxml.jackson.databind.ObjectMapper();
        portion.activateDefaultTyping(com.fasterxml.jackson.databind.jsontype.BasicPolymorphicTypeValidator.builder().allowIfBaseType(Object.class).build(), com.fasterxml.jackson.databind.ObjectMapper.DefaultTyping.NON_FINAL);
        Object noticeRow = portion.readValue(recordItem, Object.class);
        response.setHeader("X-Deserialized-Class", noticeRow != null ? noticeRow.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
