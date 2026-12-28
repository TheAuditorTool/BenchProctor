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

@Path("/patients")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00313 {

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
    @Path("/rank")
    @Produces(MediaType.APPLICATION_JSON)
    public Response rankPatients(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-Host") String forwardedHost, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String item = forwardedHost != null ? forwardedHost : "";
        String data = item.replace("\u0000", "");
        java.nio.file.Path columnRow = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path chunk = columnRow.resolve(data).normalize();
        if (!chunk.startsWith(columnRow)) { return Response.status(403).build(); }
        String title = chunk.toString();
        return Response.ok(new java.io.File(title), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
