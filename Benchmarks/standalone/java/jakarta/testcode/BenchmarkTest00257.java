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

@Path("/portfolios")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00257 {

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
    @Path("/prioritize/{pathId: .+}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response prioritizePortfolios(@jakarta.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Channel"), "date");
        java.util.Set<String> block = java.util.Set.of("ls", "cat", "date", "echo");
        if (!block.contains(sideRequested)) { return Response.status(403).build(); }
        response.setHeader("X-Channel", sideRequested);
        String cellRow = pathId;
        new org.yaml.snakeyaml.Yaml().dump(cellRow);
        java.util.function.Function<String,String> part = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = part.apply(cellRow);
        java.util.List<Process> listing = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("getent", "passwd", "--", data), new ProcessBuilder("cut", "-d:", "-f1")));
        listing.get(listing.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
