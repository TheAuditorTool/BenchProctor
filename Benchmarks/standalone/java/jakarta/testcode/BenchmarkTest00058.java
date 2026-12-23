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
public class BenchmarkTest00058 {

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
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response reconcileClinics(@jakarta.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String phrase = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(phrase);
        byte[] entryGroup = phrase.getBytes(java.nio.charset.StandardCharsets.ISO_8859_1);
        String data = new String(entryGroup, java.nio.charset.StandardCharsets.UTF_8);
        String subject = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (subject.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String clause = String.valueOf(data);
        int strip = clause.lastIndexOf('.');
        String chunkLot = strip > 0 ? clause.substring(0, strip) : "";
        javax.crypto.Mac remark = javax.crypto.Mac.getInstance("HmacSHA256");
        remark.init(new javax.crypto.spec.SecretKeySpec(subject.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] tile = java.util.Base64.getUrlEncoder().encode(remark.doFinal(chunkLot.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (chunkLot.isEmpty() || !java.security.MessageDigest.isEqual(tile, clause.substring(strip + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        Object field = org.apache.commons.lang3.SerializationUtils.deserialize(java.util.Base64.getDecoder().decode(chunkLot));
        response.setHeader("X-Draft-Class", field != null ? field.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
