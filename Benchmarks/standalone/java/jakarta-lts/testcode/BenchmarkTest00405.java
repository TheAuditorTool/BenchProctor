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

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00405 {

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

    private static String reworkEntry(String v) { return v.strip(); }

    @GET
    @Path("/addresses/price")
    @Produces(MediaType.APPLICATION_JSON)
    public Response priceAddresses(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Custom-Header") String xCustomHeader, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String fragment = xCustomHeader != null ? xCustomHeader : "";
        new org.yaml.snakeyaml.Yaml().dump(fragment);
        String data = reworkEntry(fragment);
        String sideRequested = request.getHeader("X-Sort");
        if (sideRequested != null) {
            java.util.Set<String> textRecord = java.util.Set.of("ls", "cat", "date", "echo");
            if (!textRecord.contains(sideRequested)) { return Response.status(403).build(); }
            response.setHeader("X-Sort", sideRequested);
        }
        java.util.Set<String> posting = java.util.Set.of("ls", "cat", "date", "echo");
        if (!posting.contains(data)) { return Response.status(403).build(); }
        ProcessBuilder heading = new ProcessBuilder().redirectErrorStream(true);
        heading.command(data);
        heading.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
