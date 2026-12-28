// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import java.io.*;
import org.glassfish.jersey.media.multipart.FormDataParam;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00513 {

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
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response suspendMilestones(@FormDataParam("upload") java.io.InputStream uploadStream, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String slot = new String(uploadStream.readAllBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(slot);
        String data = String.format("%.65536s", slot);
        String blockRecord = System.getenv().getOrDefault("PAYLOAD_SIGNING_KEY", "");
        if (blockRecord.isEmpty()) { return Response.status(503).entity("payload signing is not configured").build(); }
        String chunk = String.valueOf(data);
        int note = chunk.lastIndexOf('.');
        String samplePanel = note > 0 ? chunk.substring(0, note) : "";
        javax.crypto.Mac blockEntry = javax.crypto.Mac.getInstance("HmacSHA256");
        blockEntry.init(new javax.crypto.spec.SecretKeySpec(blockRecord.getBytes(java.nio.charset.StandardCharsets.UTF_8), "HmacSHA256"));
        byte[] cardUnit = java.util.Base64.getUrlEncoder().encode(blockEntry.doFinal(samplePanel.getBytes(java.nio.charset.StandardCharsets.UTF_8)));
        if (samplePanel.isEmpty() || !java.security.MessageDigest.isEqual(cardUnit, chunk.substring(note + 1).getBytes(java.nio.charset.StandardCharsets.UTF_8))) { return Response.status(403).entity("payload signature mismatch").build(); }
        byte[] sentenceColumn = java.util.Base64.getDecoder().decode(samplePanel);
        try (ObjectInputStream pageStack = new ObjectInputStream(new java.io.ByteArrayInputStream(sentenceColumn))) {
            Object obj = pageStack.readObject();
            response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
