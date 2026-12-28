// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.io.*;
import org.glassfish.jersey.media.multipart.FormDataParam;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Path("/deposits")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00294 {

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
    @Path("/track")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response trackDeposits(@FormDataParam("upload") java.io.InputStream uploadStream, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String fragment = new String(uploadStream.readAllBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(fragment);
        java.io.StringWriter noticeSlip = new java.io.StringWriter();
        new java.io.PrintWriter(noticeSlip).printf("%s", fragment);
        String data = noticeSlip.toString();
        String posting = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (posting.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String row = String.valueOf(data);
        int caption = row.lastIndexOf('.');
        String memoField = caption > 0 ? row.substring(0, caption) : "";
        javax.crypto.Mac excerpt = javax.crypto.Mac.getInstance("HmacSHA256");
        excerpt.init(new javax.crypto.spec.SecretKeySpec(posting.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] sampleUnit = java.util.Base64.getUrlEncoder().encode(excerpt.doFinal(memoField.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (memoField.isEmpty() || !java.security.MessageDigest.isEqual(sampleUnit, row.substring(caption + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        byte[] sampleTile = java.util.Base64.getDecoder().decode(memoField);
        try (ObjectInputStream blockLine = new ObjectInputStream(new java.io.ByteArrayInputStream(sampleTile))) {
            Object obj = blockLine.readObject();
            response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
