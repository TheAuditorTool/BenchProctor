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
public class BenchmarkTest00301 {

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
    public Response summarizeRegistrations(@jakarta.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("previous"), "https://cdn.acmecdn.net/");
        java.net.URI entry = java.net.URI.create(sideRequested);
        int noteCard = entry.getPort() != -1 ? entry.getPort() : "https".equalsIgnoreCase(entry.getScheme()) ? 443 : 80;
        String column = (entry.getScheme() + "://" + entry.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + noteCard;
        if (entry.getRawUserInfo() != null || !column.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { return Response.status(403).build(); }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"alternate\"");
        String memo = id != null ? id : "";
        String data = String.join(" ", memo.split("[ \\t]+"));
        String cell = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(data), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL snapshotField = java.net.URI.create(cell).toURL();
        java.net.HttpURLConnection sample = (java.net.HttpURLConnection) snapshotField.openConnection();
        sample.setInstanceFollowRedirects(false);
        sample.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(sample.getResponseCode()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
