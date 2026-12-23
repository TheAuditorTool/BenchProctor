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
public class BenchmarkTest00352 {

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
    public Response reopenExpenses(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String slot = rawBody != null ? rawBody : "";
        java.util.Map.Entry<String, Boolean> chunkGroup = slot.startsWith("\uFEFF") ? java.util.Map.entry(slot.substring(1), true) : java.util.Map.entry(slot, false);
        String data = chunkGroup.getValue() ? chunkGroup.getKey().strip() : chunkGroup.getKey();
        byte[] panel = new byte[16];
        try (java.io.InputStream memo = java.nio.file.Files.newInputStream(java.nio.file.Path.of("/dev/urandom"))) { memo.readNBytes(panel, 0, 16); }
        String item = Integer.toHexString(data.hashCode()) + "." + java.util.Base64.getUrlEncoder().withoutPadding().encodeToString(panel);
        response.setHeader("X-Reset-Token", item);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
