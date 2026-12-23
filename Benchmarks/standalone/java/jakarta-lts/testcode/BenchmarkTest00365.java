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
public class BenchmarkTest00365 {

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
    @Path("/rentals/reserve")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response reserveRentals(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Banner"), "index.html");
        java.nio.file.Path row = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path portionPanel = row.resolve(sideRequested).normalize();
        if (!portionPanel.startsWith(row)) { return Response.status(403).build(); }
        String sideCheckedPath = portionPanel.toString();
        response.setHeader("X-Banner-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        String field = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(field);
        String data = field.isEmpty() ? "default" : field;
        java.util.Set<String> tile = java.util.Set.of("config.json", "index.html");
        if (!tile.contains(data)) { return Response.status(403).build(); }
        String portion = "/var/app/data/" + data;
        try (java.io.InputStream textRecord = new java.io.FileInputStream(portion)) {
            response.setHeader("X-File-Bytes", String.valueOf(textRecord.readAllBytes().length));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
