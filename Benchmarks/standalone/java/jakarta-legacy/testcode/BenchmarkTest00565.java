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

@Path("/rosters")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00565 {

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

    private static final org.slf4j.Logger LOG = org.slf4j.LoggerFactory.getLogger(BenchmarkTest00565.class);

    @GET
    @Path("/create")
    @Produces(MediaType.APPLICATION_JSON)
    public Response createRosters(@javax.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String snapshot = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(snapshot);
        String data;
        try { data = String.valueOf(Integer.parseInt(snapshot)); }
        catch (NumberFormatException requestFault) { data = snapshot; }
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("region"), "all");
        String sectionStack = sideRequested.matches("^(info|warn|error|debug)$") ? sideRequested : "info";
        response.setHeader("X-Region", sectionStack);
        if (!data.matches("^[a-zA-Z0-9 _.%\\-]+$")) { return Response.status(400).build(); }
        String searchTerm = data.strip();
        LOG.info("Search requested for " + searchTerm);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
