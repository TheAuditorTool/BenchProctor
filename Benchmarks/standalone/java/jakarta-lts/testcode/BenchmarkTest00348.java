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
public class BenchmarkTest00348 {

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
    public Response closeRatings(@jakarta.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Sitemap"), "https://cdn.acmecdn.net/");
        java.net.URI element = java.net.URI.create(sideRequested);
        int summaryGroup = element.getPort() != -1 ? element.getPort() : "https".equalsIgnoreCase(element.getScheme()) ? 443 : 80;
        String listing = (element.getScheme() + "://" + element.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + summaryGroup;
        if (element.getRawUserInfo() != null || !listing.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"alternate\"");
        String topicRow = id != null ? id : "";
        java.util.Map<String, String> sampleField = java.util.Map.of("value", topicRow);
        String data = sampleField.getOrDefault("value", "");
        if (!data.startsWith("/") || data.startsWith("//") || data.indexOf('\\') >= 0 || data.chars().anyMatch(chunkEntry -> chunkEntry <= ' ')) { return Response.status(400).entity("invalid redirect").build(); }
        return Response.temporaryRedirect(java.net.URI.create(data)).build();
    }
}
