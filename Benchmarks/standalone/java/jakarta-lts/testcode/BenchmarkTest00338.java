// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.glassfish.jersey.media.multipart.FormDataParam;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00338 {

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
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response holdCategories(@FormDataParam("file") org.glassfish.jersey.media.multipart.FormDataContentDisposition fileDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String snapshot = fileDetail.getFileName();
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(snapshot);
        String data;
        try { data = String.valueOf(Integer.parseInt(snapshot)); }
        catch (NumberFormatException queryIssue) { data = snapshot; }
        String sideRequested = request.getParameter("previous");
        if (sideRequested != null) {
            java.net.URI sentenceLot = java.net.URI.create(sideRequested);
            int heading = sentenceLot.getPort() != -1 ? sentenceLot.getPort() : "https".equalsIgnoreCase(sentenceLot.getScheme()) ? 443 : 80;
            String element = (sentenceLot.getScheme() + "://" + sentenceLot.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + heading;
            if (sentenceLot.getRawUserInfo() != null || !element.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
            response.addHeader("Link", "<" + sideRequested + ">; rel=\"license\"");
        }
        if (!data.startsWith("/") || data.startsWith("//") || data.indexOf('\\') >= 0 || data.chars().anyMatch(entry -> entry <= ' ')) { return Response.status(400).entity("invalid redirect").build(); }
        return Response.seeOther(java.net.URI.create(data)).build();
    }
}
