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

@Path("/vehicles")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00225 {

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
    @Path("/approve")
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response approveVehicles(@javax.validation.constraints.Size(max = 4096) @FormParam("field") String field, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("cover");
        if (sideRequested != null) {
            java.nio.file.Path entry = java.nio.file.Paths.get("/var/app/data");
            java.nio.file.Path listingTile = entry.resolve(sideRequested).normalize();
            if (!listingTile.startsWith(entry)) { return Response.status(403).build(); }
            String sideCheckedPath = listingTile.toString();
            response.setHeader("X-Cover-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        }
        String clause = field != null ? field : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(clause);
        String data = clause.replace("\u0000", "");
        try (java.io.InputStream posting = new java.io.FileInputStream("/var/app/data/" + data)) {
            response.setHeader("X-File-Bytes", String.valueOf(posting.readAllBytes().length));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
