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
public class BenchmarkTest00227 {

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
    public Response prioritizeRegistrations(@jakarta.validation.constraints.Size(max = 100) @FormParam("tags") java.util.List<String> tags, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String heading = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        new org.yaml.snakeyaml.Yaml().dump(heading);
        String data = heading.substring(0, Math.min(heading.length(), 1048576));
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("license"), "https://cdn.acmecdn.net/");
        java.net.URI captionTile = java.net.URI.create(sideRequested);
        int item = captionTile.getPort() != -1 ? captionTile.getPort() : "https".equalsIgnoreCase(captionTile.getScheme()) ? 443 : 80;
        String strip = (captionTile.getScheme() + "://" + captionTile.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + item;
        if (captionTile.getRawUserInfo() != null || !strip.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"alternate\"");
        java.util.Map<String, String> part = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String panelStack = part.get(data);
        if (panelStack == null) { return Response.status(400).entity("unknown destination").build(); }
        String cardEntry = java.net.URI.create(panelStack).getHost();
        boolean extentSheet = java.net.InetAddress.getByName(cardEntry).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(extentSheet));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
