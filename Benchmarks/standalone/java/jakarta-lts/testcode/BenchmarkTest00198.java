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
public class BenchmarkTest00198 {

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
    @Path("/")
    @Produces(MediaType.APPLICATION_JSON)
    public Response lockShifts(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-For") String xForwardedFor, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String chunk = xForwardedFor != null ? xForwardedFor : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(chunk);
        String data = chunk.replace("\u0000", "");
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("logo"), "index.html");
        java.nio.file.Path partBatch = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path item = partBatch.resolve(sideRequested).normalize();
        if (!item.startsWith(partBatch)) { return Response.status(403).build(); }
        String fragment = item.toString();
        response.setHeader("X-Logo-Size", String.valueOf(new java.io.File(fragment).length()));
        java.nio.file.Files.copy(java.nio.file.Paths.get("/var/app/data/" + data), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
