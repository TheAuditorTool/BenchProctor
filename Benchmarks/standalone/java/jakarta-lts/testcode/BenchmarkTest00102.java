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
public class BenchmarkTest00102 {
    private static class NotebookLot {
        public String query;
        public java.util.Map<String, Object> variables;
        public NotebookLot() {}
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
    public Response approveBids(NotebookLot req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String excerpt = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        String data;
        if (excerpt.length() > 65536) { data = excerpt.substring(0, 65536); }
        else { data = excerpt; }
        int chunkCount = Integer.parseInt(data);
        int pageStrip;
        try { pageStrip = Math.multiplyExact(chunkCount, 64); }
        catch (ArithmeticException streamProblem) { return Response.status(422).entity("spool too large").build(); }
        byte[] spoolBuffer = new byte[pageStrip];
        response.setHeader("X-Spool-Bytes", String.valueOf(spoolBuffer.length));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
