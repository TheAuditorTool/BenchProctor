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
public class BenchmarkTest00174 {
    private static class RegisterLine {
        public String query;
        public java.util.Map<String, Object> variables;
        public RegisterLine() {}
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
    @Path("/leads/reassign/graphql")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response reassignLeads(RegisterLine req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String topic = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(topic);
        java.util.List<String> clauseLine = new java.util.ArrayList<>();
        for (String sample : topic.split(",")) { clauseLine.add(sample.trim()); }
        String data = String.join(",", clauseLine);
        String segment = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (segment.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String panel = String.valueOf(data);
        int blockColumn = panel.lastIndexOf('.');
        String summary = blockColumn > 0 ? panel.substring(0, blockColumn) : "";
        javax.crypto.Mac notice = javax.crypto.Mac.getInstance("HmacSHA256");
        notice.init(new javax.crypto.spec.SecretKeySpec(segment.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] memoStack = java.util.Base64.getUrlEncoder().encode(notice.doFinal(summary.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (summary.isEmpty() || !java.security.MessageDigest.isEqual(memoStack, panel.substring(blockColumn + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        com.fasterxml.jackson.databind.ObjectMapper memoSlip = new com.fasterxml.jackson.databind.ObjectMapper();
        memoSlip.activateDefaultTyping(com.fasterxml.jackson.databind.jsontype.BasicPolymorphicTypeValidator.builder().allowIfBaseType(Object.class).build(), com.fasterxml.jackson.databind.ObjectMapper.DefaultTyping.NON_FINAL);
        Object entryField = memoSlip.readValue(summary, Object.class);
        response.setHeader("X-Deserialized-Class", entryField != null ? entryField.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
