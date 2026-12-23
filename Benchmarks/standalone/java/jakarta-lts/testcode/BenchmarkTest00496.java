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
public class BenchmarkTest00496 {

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
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response reopenParcels(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("support");
        if (sideRequested != null) {
            java.net.URI posting = java.net.URI.create(sideRequested);
            int chunkSheet = posting.getPort() != -1 ? posting.getPort() : "https".equalsIgnoreCase(posting.getScheme()) ? 443 : 80;
            String passage = (posting.getScheme() + "://" + posting.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + chunkSheet;
            if (posting.getRawUserInfo() != null || !passage.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
            response.addHeader("Link", "<" + sideRequested + ">; rel=\"license\"");
        }
        String title = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(title);
        String data = String.join(" ", title.split("[ \\t]+"));
        java.util.Map<String, String> extent = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String panelBlock = extent.get(data);
        if (panelBlock == null) { return Response.status(400).entity("unknown destination").build(); }
        org.apache.hc.client5.http.classic.methods.HttpGet summary = new org.apache.hc.client5.http.classic.methods.HttpGet(panelBlock);
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient fetchClient = org.apache.hc.client5.http.impl.classic.HttpClients.custom().disableRedirectHandling().build()) {
            int content = fetchClient.execute(summary, fragment -> fragment.getCode());
            response.setHeader("X-Fetch-Status", String.valueOf(content));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
