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

@Path("/expenses")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00482 {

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
    @Path("/show")
    @Produces(MediaType.APPLICATION_JSON)
    public Response showExpenses(@jakarta.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String slot = id != null ? id : "";
        String data;
        switch (slot.isEmpty() ? '\0' : slot.charAt(0)) {
            case '\uFEFF': data = slot.substring(1); break;
            case ' ': case '\t': data = slot.strip(); break;
            default: data = slot; break;
        }
        byte[] captionCard = new byte[8];
        try (java.io.InputStream sentence = java.nio.file.Files.newInputStream(java.nio.file.Path.of("/dev/urandom"))) { sentence.readNBytes(captionCard, 0, 8); }
        int phrasePart = (int) Long.remainderUnsigned(java.nio.ByteBuffer.wrap(captionCard).getLong(), 1_000_000);
        response.setHeader("X-Otp-Ref", Integer.toHexString(data.hashCode()) + ":" + String.format("%06d", phrasePart));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
