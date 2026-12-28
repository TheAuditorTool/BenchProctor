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
public class BenchmarkTest00012 {
    private static class BulletinUnit {
        public String query;
        public java.util.Map<String, Object> variables;
        public BulletinUnit() {}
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
    public Response rescheduleDeposits(BulletinUnit req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String cell = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        java.util.regex.Matcher segmentBatch = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(cell);
        String data = segmentBatch.matches() ? segmentBatch.group(1) : "";
        String sideRequested = request.getParameter("locale");
        if (sideRequested != null) {
            if (!sideRequested.matches("^[a-zA-Z0-9 _.%\\-]+$")) { return Response.status(400).build(); }
            response.setHeader("X-Locale", sideRequested);
        }
        if (!data.matches("^[a-zA-Z0-9 _.%\\-]+$")) { return Response.status(400).build(); }
        System.err.println("user action: " + data);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
