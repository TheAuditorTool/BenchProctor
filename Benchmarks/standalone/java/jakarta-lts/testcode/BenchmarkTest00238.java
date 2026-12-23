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
public class BenchmarkTest00238 {
    private static class NotebookLine {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public NotebookLine() {}
        public NotebookLine(String payload) { this.payload = payload; }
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
    public Response holdPlans(@Valid NotebookLine req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String slot = req.payload;
        String data = slot;
        while (data.endsWith(" ") || data.endsWith("\t")) { data = data.substring(0, data.length() - 1); }
        java.util.List<String> chunkEntry = new java.util.ArrayList<>(java.util.Arrays.asList("ABCDEFGHJKLMNPQRSTUVWXYZ23456789".split("")));
        java.util.Collections.shuffle(chunkEntry, java.security.SecureRandom.getInstance("DRBG"));
        String cell = String.join("", chunkEntry.subList(0, 10));
        response.setHeader("X-Invite", Integer.toHexString(data.hashCode()) + "-" + cell);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
