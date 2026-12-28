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
public class BenchmarkTest00429 {
    private static class GazetteUnit {
        public String query;
        public java.util.Map<String, Object> variables;
        public GazetteUnit() {}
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

    private static String unfoldLine(String v) { return v.strip(); }

    @POST
    @Path("/graphql")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response archivePledges(GazetteUnit req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Section"), "all");
        String cell = sideRequested.matches("^(active|idle|expired|revoked)$") ? sideRequested : "active";
        response.setHeader("X-Section", cell);
        String slotColumn = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(slotColumn);
        String data = unfoldLine(slotColumn);
        double field;
        try { field = Double.parseDouble(data); }
        catch (NumberFormatException recordCause) { return Response.status(400).build(); }
        String passageGroup = String.valueOf(field);
        System.setProperty("app.support.contact", passageGroup);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
