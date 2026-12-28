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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00014 {
    private static class CompendiumGroup {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public CompendiumGroup() {}
        public CompendiumGroup(String payload) { this.payload = payload; }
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
    @Path("/")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response publishBookings(@Valid CompendiumGroup req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String posting = req.payload;
        String data;
        if (posting.length() > 65536) { data = posting.substring(0, 65536); }
        else { data = posting; }
        String entryCard = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (entryCard.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String excerpt = String.valueOf(data);
        int caption = excerpt.lastIndexOf('.');
        String subject = caption > 0 ? excerpt.substring(0, caption) : "";
        javax.crypto.Mac clausePiece = javax.crypto.Mac.getInstance("HmacSHA256");
        clausePiece.init(new javax.crypto.spec.SecretKeySpec(entryCard.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] fragment = java.util.Base64.getUrlEncoder().encode(clausePiece.doFinal(subject.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (subject.isEmpty() || !java.security.MessageDigest.isEqual(fragment, excerpt.substring(caption + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        com.fasterxml.jackson.databind.ObjectMapper row = new com.fasterxml.jackson.databind.ObjectMapper();
        row.activateDefaultTyping(com.fasterxml.jackson.databind.jsontype.BasicPolymorphicTypeValidator.builder().allowIfBaseType(Object.class).build(), com.fasterxml.jackson.databind.ObjectMapper.DefaultTyping.NON_FINAL);
        Object postingCard = row.readValue(subject, Object.class);
        response.setHeader("X-Deserialized-Class", postingCard != null ? postingCard.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
