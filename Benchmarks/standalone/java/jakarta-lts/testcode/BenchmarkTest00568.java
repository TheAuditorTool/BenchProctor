// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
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
public class BenchmarkTest00568 {
    private static class DocketPiece {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public DocketPiece() {}
        public DocketPiece(String payload) { this.payload = payload; }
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
    @Path("/")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response showVisits(@Valid DocketPiece req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String quote = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(quote);
        String data = String.join(" ", quote.split("[ \\t]+"));
        int paragraphStack = Integer.parseInt(data);
        long fragment = (long) paragraphStack + 1;
        if (fragment > Integer.MAX_VALUE) { return Response.status(422).entity("size out of range").build(); }
        response.setHeader("X-Alloc-Size", String.valueOf(fragment));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
