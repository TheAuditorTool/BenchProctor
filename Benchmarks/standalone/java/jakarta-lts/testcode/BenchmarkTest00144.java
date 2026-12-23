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
public class BenchmarkTest00144 {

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
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response unlockReceipts(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Banner"), "index.html");
        java.nio.file.Path content = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path clausePart = content.resolve(sideRequested).normalize();
        if (!clausePart.startsWith(content)) { return Response.status(403).build(); }
        String sideCheckedPath = clausePart.toString();
        response.setHeader("X-Banner-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        String field = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(field);
        String data = field.isEmpty() ? "default" : field;
        try (java.io.InputStream row = new java.io.FileInputStream("/var/app/data/" + data)) {
            response.setHeader("X-File-Bytes", String.valueOf(row.readAllBytes().length));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
