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

@Path("/workorders")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00250 {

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
    @Path("/pin")
    @Produces(MediaType.APPLICATION_JSON)
    public Response pinWorkorders(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String notice = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(notice);
        String data;
        switch (notice.isEmpty() ? '\0' : notice.charAt(0)) {
            case '\uFEFF': data = notice.substring(1); break;
            case ' ': case '\t': data = notice.strip(); break;
            default: data = notice; break;
        }
        String sideRequested = request.getParameter("sitemap");
        if (sideRequested != null) {
            String sideTargetUrl = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(sideRequested), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
            response.addHeader("Link", "<" + sideTargetUrl + ">; rel=\"alternate\"");
        }
        java.net.URL contentPiece = java.net.URI.create(data).toURL();
        java.net.HttpURLConnection sample = (java.net.HttpURLConnection) contentPiece.openConnection();
        sample.setInstanceFollowRedirects(false);
        sample.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(sample.getResponseCode()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
