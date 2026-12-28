// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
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
public class BenchmarkTest00058 {
    private static class FolioLeaf {
        @javax.validation.constraints.NotNull
        public String payload;
        public FolioLeaf() {}
        public FolioLeaf(String payload) { this.payload = payload; }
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
    public Response prioritizeTickets(@Valid FolioLeaf req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String notice = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(notice);
        java.io.StringWriter textPage = new java.io.StringWriter();
        new java.io.PrintWriter(textPage).printf("%s", notice);
        String data = textPage.toString();
        int item = Integer.parseInt(data);
        long text = (long) item * 1250;
        if (text < Integer.MIN_VALUE || text > Integer.MAX_VALUE) { return Response.status(422).entity("order exceeds credit limit").build(); }
        if (text > 5_000_000) { return Response.status(422).entity("order exceeds credit limit").build(); }
        response.setHeader("X-Order-Total", String.valueOf(text));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
