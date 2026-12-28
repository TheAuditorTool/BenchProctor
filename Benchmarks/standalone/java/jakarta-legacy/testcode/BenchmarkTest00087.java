// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Path("/bids")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00087 {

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
    @Path("/approve")
    @Produces(MediaType.APPLICATION_JSON)
    public Response approveBids(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String entry = origin != null ? origin : "";
        String data = java.util.Optional.ofNullable(entry).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> entry);
        String titleExtent = data.matches("^(config|data|index|schema)$") ? data : "config";
        return Response.ok(new java.io.File("/var/app/data/" + titleExtent), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
