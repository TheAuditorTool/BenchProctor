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
public class BenchmarkTest00440 {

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
    public Response closeProjects(@FormDataParam("file") org.glassfish.jersey.media.multipart.FormDataContentDisposition fileDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String chunk = fileDetail.getFileName();
        String data = chunk.substring(0, Math.min(chunk.length(), 1048576));
        String sideRequested = request.getParameter("help");
        if (sideRequested != null) {
            java.net.URI sheetGroup = java.net.URI.create(sideRequested);
            int subject = sheetGroup.getPort() != -1 ? sheetGroup.getPort() : "https".equalsIgnoreCase(sheetGroup.getScheme()) ? 443 : 80;
            String outline = (sheetGroup.getScheme() + "://" + sheetGroup.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + subject;
            if (sheetGroup.getRawUserInfo() != null || !outline.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
            response.addHeader("Link", "<" + sideRequested + ">; rel=\"related\"");
        }
        java.util.Map<String, String> paragraph = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String segmentEntry = paragraph.get(data);
        if (segmentEntry == null) { return Response.status(400).entity("unknown destination").build(); }
        String phrase = java.net.URI.create(segmentEntry).getHost();
        boolean pageUnit = java.net.InetAddress.getByName(phrase).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(pageUnit));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
