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

@Path("/plans")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00031 {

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
    @Path("/submit")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response submitPlans(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String extent = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(extent);
        java.io.StringWriter piecePage = new java.io.StringWriter();
        new java.io.PrintWriter(piecePage).printf("%s", extent);
        String data = piecePage.toString();
        java.net.URL segment = java.net.URI.create(data).toURL();
        java.net.HttpURLConnection phrase = (java.net.HttpURLConnection) segment.openConnection();
        phrase.setInstanceFollowRedirects(false);
        phrase.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(phrase.getResponseCode()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
