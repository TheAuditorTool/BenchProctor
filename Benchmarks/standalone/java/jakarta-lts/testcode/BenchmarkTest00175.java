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
public class BenchmarkTest00175 {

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
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response archiveAppointments(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String topic = rawBody != null ? rawBody : "";
        String data;
        try { data = new String(java.util.Base64.getDecoder().decode(topic), java.nio.charset.StandardCharsets.UTF_8); }
        catch (IllegalArgumentException streamIssue) { data = topic; }
        String sentenceItem = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        byte[] card = new byte[12];
        try (java.io.InputStream content = java.nio.file.Files.newInputStream(java.nio.file.Path.of("/dev/urandom"))) { content.readNBytes(card, 0, 12); }
        StringBuilder caption = new StringBuilder();
        for (byte memoPanel : card) { caption.append(sentenceItem.charAt(memoPanel & 31)); }
        String sheetBatch = caption.toString();
        response.setHeader("X-Referral", Integer.toHexString(data.hashCode()) + "-" + sheetBatch);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
