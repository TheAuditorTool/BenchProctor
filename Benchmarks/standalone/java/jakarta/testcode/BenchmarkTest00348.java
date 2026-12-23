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
public class BenchmarkTest00348 {
    private static class CompendiumItem {
        public String query;
        public java.util.Map<String, Object> variables;
        public CompendiumItem() {}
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
    @Path("/graphql")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response splitTickets(CompendiumItem req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("stylesheet");
        if (sideRequested != null) {
            java.nio.file.Path extent = java.nio.file.Paths.get("/var/app/data");
            java.nio.file.Path cellExtent = extent.resolve(sideRequested).normalize();
            if (!cellExtent.startsWith(extent)) { return Response.status(403).build(); }
            String sideCheckedPath = cellExtent.toString();
            response.setHeader("X-Stylesheet-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        }
        String clause = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(clause);
        String data = clause.substring(0, Math.min(clause.length(), 1048576));
        String part = data.matches("^(config|data|index|schema)$") ? data : "config";
        return Response.ok(new java.io.File("/var/app/data/" + part), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
