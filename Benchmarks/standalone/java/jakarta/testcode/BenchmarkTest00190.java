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
public class BenchmarkTest00190 {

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
    @Path("/")
    @Produces(MediaType.APPLICATION_JSON)
    public Response rankRosters(@jakarta.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("mirror"), "https://cdn.acmecdn.net/");
        java.net.URI column = java.net.URI.create(sideRequested);
        int partGroup = column.getPort() != -1 ? column.getPort() : "https".equalsIgnoreCase(column.getScheme()) ? 443 : 80;
        String entry = (column.getScheme() + "://" + column.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + partGroup;
        if (column.getRawUserInfo() != null || !entry.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"help\"");
        String cell = id != null ? id : "";
        jakarta.ws.rs.client.Client fetchClient = jakarta.ws.rs.client.ClientBuilder.newBuilder().property("jersey.config.client.followRedirects", false).build();
        try {
            String sample = fetchClient.target(cell).request().get(String.class);
            response.setHeader("X-Fetch-Length", String.valueOf(sample.length()));
        } finally { fetchClient.close(); }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
