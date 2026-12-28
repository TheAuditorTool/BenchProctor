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

@Path("/workorders")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00497 {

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
    @Path("/summarize")
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response summarizeWorkorders(@javax.validation.constraints.Size(max = 4096) @FormParam("field") String field, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("support");
        if (sideRequested != null) {
            java.util.Map<String, String> column = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
            String sideTargetUrl = column.get(sideRequested);
            if (sideTargetUrl == null) { return Response.status(400).entity("unknown destination").build(); }
            response.addHeader("Link", "<" + sideTargetUrl + ">; rel=\"license\"");
        }
        String fieldValue = field != null ? field : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(fieldValue);
        java.util.Properties snapshotItem = new java.util.Properties();
        snapshotItem.setProperty("value", "");
        java.util.Properties piece = new java.util.Properties(snapshotItem);
        if (!fieldValue.isBlank()) { piece.setProperty("value", fieldValue); }
        String data = piece.getProperty("value");
        String sheet = java.net.URI.create(data).getHost();
        boolean title = java.net.InetAddress.getByName(sheet).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(title));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
