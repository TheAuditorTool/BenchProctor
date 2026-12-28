// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.net.*;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Path("/enrollments")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00422 {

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
    @Path("/assign")
    @Produces(MediaType.APPLICATION_JSON)
    public Response assignEnrollments(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String part = origin != null ? origin : "";
        java.util.Properties subjectColumn = new java.util.Properties();
        subjectColumn.setProperty("value", "");
        java.util.Properties strip = new java.util.Properties(subjectColumn);
        if (!part.isBlank()) { strip.setProperty("value", part); }
        String data = strip.getProperty("value");
        java.net.URI parsed = java.net.URI.create(data);
        int parsedPort = parsed.getPort() != -1 ? parsed.getPort() : "https".equalsIgnoreCase(parsed.getScheme()) ? 443 : 80;
        String parsedOrigin = (parsed.getScheme() + "://" + parsed.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + parsedPort;
        if (parsed.getRawUserInfo() != null || !parsedOrigin.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
        String portion = String.valueOf(data);
        String notice = portion.contains("://") ? java.net.URI.create(portion).getHost() : portion;
        new Socket(notice, 80).close();
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
