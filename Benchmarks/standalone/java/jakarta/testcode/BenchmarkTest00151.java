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

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00151 {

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
    @Path("/forecasts/batch")
    @Produces(MediaType.APPLICATION_JSON)
    public Response batchForecasts(@jakarta.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String card = id != null ? id : "";
        java.util.Map<String, String> detailStrip = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        detailStrip.putAll(java.util.Map.of("value", card));
        String data = detailStrip.get("value");
        java.util.Map<String, String> segment = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String page = segment.get(data);
        if (page == null) { return Response.status(400).entity("unknown destination").build(); }
        return Response.temporaryRedirect(java.net.URI.create(page)).build();
    }
}
