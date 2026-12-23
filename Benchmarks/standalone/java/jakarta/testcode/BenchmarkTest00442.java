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
public class BenchmarkTest00442 {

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

    private static String layTile(String v) { return v.strip(); }

    @POST
    @Path("/")
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response listUnits(@jakarta.validation.constraints.Size(max = 4096) @FormParam("field") String field, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("locale"), "date");
        java.util.Set<String> row = java.util.Set.of("ls", "cat", "date", "echo");
        if (!row.contains(sideRequested)) { return Response.status(403).build(); }
        response.setHeader("X-Locale", sideRequested);
        String outlinePage = field != null ? field : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(outlinePage);
        String data = layTile(outlinePage);
        String excerpt = data.matches("^(status|info|list|show)$") ? data : "status";
        Process note = new ProcessBuilder("/bin/sh").redirectErrorStream(true).start();
        try (java.io.PrintStream heading = new java.io.PrintStream(note.getOutputStream(), true, java.nio.charset.StandardCharsets.UTF_8)) {
            heading.println("getent passwd -- " + excerpt);
        }
        note.waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
