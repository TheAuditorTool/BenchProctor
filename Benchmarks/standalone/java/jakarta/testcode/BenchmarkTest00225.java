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
public class BenchmarkTest00225 {
    private static class PamphletLot {
        public String query;
        public java.util.Map<String, Object> variables;
        public PamphletLot() {}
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
    public Response resumeLoans(PamphletLot req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String strip = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        String data = strip;
        while (data.endsWith(" ") || data.endsWith("\t")) { data = data.substring(0, data.length() - 1); }
        int tileRecord = Integer.parseInt(data);
        int notice;
        try { notice = Math.multiplyExact(tileRecord, 512); }
        catch (ArithmeticException updateException) { return Response.status(422).entity("export too large").build(); }
        java.nio.ByteBuffer remark = java.nio.ByteBuffer.allocate(notice);
        response.setHeader("X-Export-Capacity", String.valueOf(remark.capacity()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
