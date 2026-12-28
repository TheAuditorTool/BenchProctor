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
public class BenchmarkTest00271 {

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
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response assignWarranties(@javax.validation.constraints.Size(max = 4096) @FormParam("field") String field, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Parent");
        if (sideRequested != null) {
            java.util.Map<String, String> column = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
            String sideTargetUrl = column.get(sideRequested);
            if (sideTargetUrl == null) { return Response.status(400).entity("unknown destination").build(); }
            response.addHeader("Link", "<" + sideTargetUrl + ">; rel=\"related\"");
        }
        String fieldValue = field != null ? field : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(fieldValue);
        String data = String.format("%.65536s", fieldValue);
        java.net.URL fragmentLot = java.net.URI.create(data).toURL();
        java.net.HttpURLConnection draft = (java.net.HttpURLConnection) fragmentLot.openConnection();
        draft.setInstanceFollowRedirects(false);
        draft.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(draft.getResponseCode()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
