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
public class BenchmarkTest00397 {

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
    public Response resumeGuests(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Custom-Header") String xCustomHeader, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String strip = xCustomHeader != null ? xCustomHeader : "";
        String data = strip;
        while (data.endsWith(" ") || data.endsWith("\t")) { data = data.substring(0, data.length() - 1); }
        String recordPanel = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (recordPanel.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String remark = String.valueOf(data);
        int field = remark.lastIndexOf('.');
        String tile = field > 0 ? remark.substring(0, field) : "";
        javax.crypto.Mac clauseStack = javax.crypto.Mac.getInstance("HmacSHA256");
        clauseStack.init(new javax.crypto.spec.SecretKeySpec(recordPanel.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] clause = java.util.Base64.getUrlEncoder().encode(clauseStack.doFinal(tile.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (tile.isEmpty() || !java.security.MessageDigest.isEqual(clause, remark.substring(field + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        com.fasterxml.jackson.databind.ObjectMapper phrase = new com.fasterxml.jackson.databind.ObjectMapper();
        phrase.activateDefaultTyping(com.fasterxml.jackson.databind.jsontype.BasicPolymorphicTypeValidator.builder().allowIfBaseType(Object.class).build(), com.fasterxml.jackson.databind.ObjectMapper.DefaultTyping.NON_FINAL);
        Object subject = phrase.readValue(tile, Object.class);
        response.setHeader("X-Deserialized-Class", subject != null ? subject.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
