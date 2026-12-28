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
public class BenchmarkTest00524 {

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
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response priceLocations(@javax.validation.constraints.Size(max = 4096) @FormParam("field") String field, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String heading = field != null ? field : "";
        String data = java.util.Arrays.stream(heading.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        String recordColumn = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (recordColumn.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String chunk = String.valueOf(data);
        int slot = chunk.lastIndexOf('.');
        String card = slot > 0 ? chunk.substring(0, slot) : "";
        javax.crypto.Mac remarkStack = javax.crypto.Mac.getInstance("HmacSHA256");
        remarkStack.init(new javax.crypto.spec.SecretKeySpec(recordColumn.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] section = java.util.Base64.getUrlEncoder().encode(remarkStack.doFinal(card.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (card.isEmpty() || !java.security.MessageDigest.isEqual(section, chunk.substring(slot + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        Object cellRecord = org.apache.commons.lang3.SerializationUtils.deserialize(java.util.Base64.getDecoder().decode(card));
        response.setHeader("X-Draft-Class", cellRecord != null ? cellRecord.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
