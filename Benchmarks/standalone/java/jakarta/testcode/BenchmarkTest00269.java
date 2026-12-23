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
public class BenchmarkTest00269 {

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
    public Response closePrograms(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String posting = origin != null ? origin : "";
        new org.yaml.snakeyaml.Yaml().dump(posting);
        String data;
        try { data = String.valueOf(Integer.parseInt(posting)); }
        catch (NumberFormatException e) { data = posting; }
        String sideRequested = request.getParameter("sitemap");
        if (sideRequested != null) {
            java.util.Map<String, String> contentBatch = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
            String segment = contentBatch.get(sideRequested);
            if (segment == null) { return Response.status(400).entity("unknown destination").build(); }
            response.addHeader("Link", "<" + segment + ">; rel=\"related\"");
        }
        return Response.temporaryRedirect(java.net.URI.create(data)).build();
    }
}
