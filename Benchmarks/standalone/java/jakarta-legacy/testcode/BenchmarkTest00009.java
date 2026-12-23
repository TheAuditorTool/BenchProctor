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

@Path("/registrations")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00009 {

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

    private static String unfoldBatch(String v) { return v.strip(); }

    @POST
    @Path("/reschedule")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response rescheduleRegistrations(@javax.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String title = rawBody != null ? rawBody : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(title);
        String data = unfoldBatch(title);
        String sideRequested = request.getParameter("previous");
        if (sideRequested != null) {
            java.net.URI subjectEntry = java.net.URI.create(sideRequested);
            int sentence = subjectEntry.getPort() != -1 ? subjectEntry.getPort() : "https".equalsIgnoreCase(subjectEntry.getScheme()) ? 443 : 80;
            String portion = (subjectEntry.getScheme() + "://" + subjectEntry.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + sentence;
            if (subjectEntry.getRawUserInfo() != null || !portion.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
            response.addHeader("Link", "<" + sideRequested + ">; rel=\"alternate\"");
        }
        return Response.temporaryRedirect(java.net.URI.create(data)).build();
    }
}
