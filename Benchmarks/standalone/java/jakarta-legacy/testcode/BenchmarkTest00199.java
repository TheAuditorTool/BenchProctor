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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00199 {
    private static class LeafletRecord {
        public String query;
        public java.util.Map<String, Object> variables;
        public LeafletRecord() {}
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
    public Response publishDiscounts(LeafletRecord req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String section = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        String data = section.replace("\u0000", "");
        int listingPage = Integer.parseInt(data);
        long clause = (long) listingPage * 512;
        if (clause < 0 || clause > Integer.MAX_VALUE) { return Response.status(422).entity("export too large").build(); }
        java.nio.ByteBuffer tile = java.nio.ByteBuffer.allocate((int) clause);
        response.setHeader("X-Export-Capacity", String.valueOf(tile.capacity()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
