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

@Path("/timesheets")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00558 {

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
    @Path("/unlock")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response unlockTimesheets(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("support");
        if (sideRequested != null) {
            java.net.URI fragment = java.net.URI.create(sideRequested);
            int quoteColumn = fragment.getPort() != -1 ? fragment.getPort() : "https".equalsIgnoreCase(fragment.getScheme()) ? 443 : 80;
            String title = (fragment.getScheme() + "://" + fragment.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + quoteColumn;
            if (fragment.getRawUserInfo() != null || !title.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
            response.addHeader("Link", "<" + sideRequested + ">; rel=\"license\"");
        }
        String posting = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(posting);
        String data = String.join(" ", posting.split("[ \\t]+"));
        org.apache.hc.client5.http.classic.methods.HttpGet passage = new org.apache.hc.client5.http.classic.methods.HttpGet(data);
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient fetchClient = org.apache.hc.client5.http.impl.classic.HttpClients.custom().disableRedirectHandling().build()) {
            int itemEntry = fetchClient.execute(passage, extent -> extent.getCode());
            response.setHeader("X-Fetch-Status", String.valueOf(itemEntry));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
