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

@Path("/grants")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00461 {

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

    private static String resolveRow(String v) { return v.strip(); }

    @GET
    @Path("/activate")
    @Produces(MediaType.APPLICATION_JSON)
    public Response activateGrants(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Custom-Header") String xCustomHeader, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String text = xCustomHeader != null ? xCustomHeader : "";
        new org.yaml.snakeyaml.Yaml().dump(text);
        String data = resolveRow(text);
        String sideRequested = request.getHeader("X-Sort");
        if (sideRequested != null) {
            java.util.Set<String> chunkSheet = java.util.Set.of("ls", "cat", "date", "echo");
            if (!chunkSheet.contains(sideRequested)) { return Response.status(403).build(); }
            response.setHeader("X-Sort", sideRequested);
        }
        ProcessBuilder slot = new ProcessBuilder().redirectErrorStream(true);
        slot.command("/bin/bash", "-c", "ping -c 1 -- " + data);
        slot.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
