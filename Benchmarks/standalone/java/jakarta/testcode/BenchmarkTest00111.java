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
public class BenchmarkTest00111 {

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
    public Response confirmVehicles(@FormDataParam("file") org.glassfish.jersey.media.multipart.FormDataContentDisposition fileDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String extent = fileDetail.getFileName();
        String data = extent.substring(0, Math.min(extent.length(), 1048576));
        String sideRequested = request.getParameter("help");
        if (sideRequested != null) {
            java.net.URI sentencePart = java.net.URI.create(sideRequested);
            int phrase = sentencePart.getPort() != -1 ? sentencePart.getPort() : "https".equalsIgnoreCase(sentencePart.getScheme()) ? 443 : 80;
            String chunk = (sentencePart.getScheme() + "://" + sentencePart.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + phrase;
            if (sentencePart.getRawUserInfo() != null || !chunk.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
            response.addHeader("Link", "<" + sideRequested + ">; rel=\"related\"");
        }
        String segment = java.net.URI.create(data).getHost();
        boolean stripBatch = java.net.InetAddress.getByName(segment).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(stripBatch));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
