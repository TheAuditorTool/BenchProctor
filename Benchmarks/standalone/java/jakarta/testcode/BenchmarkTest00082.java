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
public class BenchmarkTest00082 {
    private static class PamphletRow {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public PamphletRow() {}
        public PamphletRow(String payload) { this.payload = payload; }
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
    public Response planRosters(@Valid PamphletRow req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String block = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(block);
        String data = String.join(" ", block.split("[ \\t]+"));
        Process phraseLine = new ProcessBuilder("/bin/sh").redirectErrorStream(true).start();
        try (java.io.PrintStream panel = new java.io.PrintStream(phraseLine.getOutputStream(), true, java.nio.charset.StandardCharsets.UTF_8)) {
            panel.println("getent passwd -- " + data);
        }
        phraseLine.waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
