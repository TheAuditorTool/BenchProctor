// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import java.io.*;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Path("/guests")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00108 {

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
    @Path("/notify")
    @Produces(MediaType.APPLICATION_JSON)
    public Response notifyGuests(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String originValue = origin != null ? origin : "";
        String data = java.util.Optional.ofNullable(originValue).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> originValue);
        String outline = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (outline.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String headingUnit = String.valueOf(data);
        int passage = headingUnit.lastIndexOf('.');
        String entry = passage > 0 ? headingUnit.substring(0, passage) : "";
        javax.crypto.Mac element = javax.crypto.Mac.getInstance("HmacSHA256");
        element.init(new javax.crypto.spec.SecretKeySpec(outline.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] titleRow = java.util.Base64.getUrlEncoder().encode(element.doFinal(entry.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (entry.isEmpty() || !java.security.MessageDigest.isEqual(titleRow, headingUnit.substring(passage + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        byte[] quote = java.util.Base64.getDecoder().decode(entry);
        try (ObjectInputStream segment = new ObjectInputStream(new java.io.ByteArrayInputStream(quote))) {
            Object obj = segment.readObject();
            response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
