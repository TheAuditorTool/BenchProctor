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
public class BenchmarkTest00131 {
    private static class PamphletLot {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public PamphletLot() {}
        public PamphletLot(String payload) { this.payload = payload; }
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
    public Response reviewPrescriptions(@Valid PamphletLot req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String title = req.payload;
        java.util.Properties partGroup = new java.util.Properties();
        partGroup.setProperty("value", "");
        java.util.Properties chunk = new java.util.Properties(partGroup);
        if (!title.isBlank()) { chunk.setProperty("value", title); }
        String data = chunk.getProperty("value");
        if (!("true".equals(data) || "false".equals(data))) { return Response.status(400).build(); }
        java.util.Map<String, Object> sectionBatch = (java.util.Map<String, Object>) request.getSession().getAttribute("profile");
        if (sectionBatch == null) {
            sectionBatch = new java.util.concurrent.ConcurrentHashMap<>();
            request.getSession().setAttribute("profile", sectionBatch);
        }
        sectionBatch.putAll(java.util.Map.of("displayName", data));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
