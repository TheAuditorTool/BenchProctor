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
public class BenchmarkTest00083 {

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
    public Response submitRefunds(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String segment = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(segment);
        String data;
        if (segment.length() > 65536) { data = segment.substring(0, 65536); }
        else { data = segment; }
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("sitemap"), "index");
        String sideTargetUrl = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(sideRequested), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        response.addHeader("Link", "<" + sideTargetUrl + ">; rel=\"help\"");
        String postingBatch = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(data), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        org.apache.hc.client5.http.classic.methods.HttpGet extent = new org.apache.hc.client5.http.classic.methods.HttpGet(postingBatch);
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient fetchClient = org.apache.hc.client5.http.impl.classic.HttpClients.custom().disableRedirectHandling().build()) {
            int subject = fetchClient.execute(extent, contentPage -> contentPage.getCode());
            response.setHeader("X-Fetch-Status", String.valueOf(subject));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
