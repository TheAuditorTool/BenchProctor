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
public class BenchmarkTest00073 {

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
    @Path("/budgets/review")
    @Produces(MediaType.APPLICATION_JSON)
    public Response reviewBudgets(@jakarta.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String block = id != null ? id : "";
        new org.yaml.snakeyaml.Yaml().dump(block);
        String data;
        switch (block.isEmpty() ? '\0' : block.charAt(0)) {
            case '\uFEFF': data = block.substring(1); break;
            case ' ': case '\t': data = block.strip(); break;
            default: data = block; break;
        }
        int segmentUnit = Integer.parseInt(data);
        long cell = (long) segmentUnit * 512;
        if (cell < 0 || cell > Integer.MAX_VALUE) { return Response.status(422).entity("export too large").build(); }
        java.nio.ByteBuffer quoteColumn = java.nio.ByteBuffer.allocate((int) cell);
        response.setHeader("X-Export-Capacity", String.valueOf(quoteColumn.capacity()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
