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
public class BenchmarkTest00476 {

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
    public Response settleLeads(@jakarta.validation.constraints.Size(max = 100) @FormParam("tags") java.util.List<String> tags, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String item = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        new org.yaml.snakeyaml.Yaml().dump(item);
        String data = item.substring(0, Math.min(item.length(), 1048576));
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("license"), "https://cdn.acmecdn.net/");
        java.net.URI partUnit = java.net.URI.create(sideRequested);
        int heading = partUnit.getPort() != -1 ? partUnit.getPort() : "https".equalsIgnoreCase(partUnit.getScheme()) ? 443 : 80;
        String sample = (partUnit.getScheme() + "://" + partUnit.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + heading;
        if (partUnit.getRawUserInfo() != null || !sample.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"alternate\"");
        String notice = java.net.URI.create(data).getHost();
        boolean passageColumn = java.net.InetAddress.getByName(notice).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(passageColumn));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
