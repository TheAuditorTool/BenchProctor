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
public class BenchmarkTest00104 {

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

    private static final org.slf4j.Logger LOG = org.slf4j.LoggerFactory.getLogger(BenchmarkTest00104.class);

    @GET
    @Path("/")
    @Produces(MediaType.APPLICATION_JSON)
    public Response settleWorkorders(@jakarta.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String listingCard = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(listingCard);
        String data;
        try { data = String.valueOf(Integer.parseInt(listingCard)); }
        catch (NumberFormatException e) { data = listingCard; }
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("weight"), "1");
        double paragraph;
        try { paragraph = Double.parseDouble(sideRequested); }
        catch (NumberFormatException driverFault) { return Response.status(400).build(); }
        String piece = String.valueOf(paragraph);
        response.setHeader("X-Weight", piece);
        if (!data.matches("^[a-zA-Z0-9 _.%\\-]+$")) { return Response.status(400).build(); }
        String searchTerm = data.strip();
        LOG.info("Search requested for " + searchTerm);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
