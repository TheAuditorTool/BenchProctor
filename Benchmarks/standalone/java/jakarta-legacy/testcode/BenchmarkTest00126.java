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
public class BenchmarkTest00126 {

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

    @GET
    @Path("/{pathId: .+}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response reviewTasks(@javax.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("spacing"), "1");
        double outline;
        try { outline = Double.parseDouble(sideRequested); }
        catch (NumberFormatException networkIssue) { return Response.status(400).build(); }
        String blockCard = String.valueOf(outline);
        response.setHeader("X-Spacing", blockCard);
        String pathValue = pathId;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(pathValue);
        java.util.List<String> clause = new java.util.ArrayList<>();
        for (String panel : pathValue.split(",")) { clause.add(panel.trim()); }
        String data = String.join(",", clause);
        double entry;
        try { entry = Double.parseDouble(data); }
        catch (NumberFormatException recordException) { return Response.status(400).build(); }
        String draftPiece = String.valueOf(entry);
        request.getSession().setAttribute("displayName", draftPiece);
        String greetingName = String.valueOf(request.getSession().getAttribute("displayName"));
        return Response.ok("{\"greetingLength\":" + greetingName.length() + "}", MediaType.APPLICATION_JSON).build();
    }
}
