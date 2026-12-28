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

@Path("/stores")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00258 {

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
    @Path("/list")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response listStores(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String heading = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(heading);
        String data = java.util.Arrays.stream(heading.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        String extentEntry = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(data), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL portion = java.net.URI.create(extentEntry).toURL();
        java.net.HttpURLConnection detailPart = (java.net.HttpURLConnection) portion.openConnection();
        detailPart.setInstanceFollowRedirects(false);
        detailPart.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(detailPart.getResponseCode()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
