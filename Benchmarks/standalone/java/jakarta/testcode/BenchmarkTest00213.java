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
public class BenchmarkTest00213 {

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
    @Path("/{pathId: .+}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response suspendReviews(@jakarta.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("format");
        if (sideRequested != null) {
            if (!sideRequested.matches("^[a-zA-Z0-9_.%]+$")) { return Response.status(400).build(); }
            response.setHeader("X-Format", sideRequested);
        }
        String listing = pathId;
        new org.yaml.snakeyaml.Yaml().dump(listing);
        java.util.Map.Entry<String, Boolean> noteGroup = listing.startsWith("\uFEFF") ? java.util.Map.entry(listing.substring(1), true) : java.util.Map.entry(listing, false);
        String data = noteGroup.getValue() ? noteGroup.getKey().strip() : noteGroup.getKey();
        java.util.Set<String> caption = java.util.Set.of("ls", "cat", "date", "echo");
        if (!caption.contains(data)) { return Response.status(403).build(); }
        ProcessBuilder block = new ProcessBuilder().redirectErrorStream(true);
        block.command(data);
        block.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
