// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Path("/fulfillments")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00430 {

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
    @Path("/close")
    @Produces(MediaType.APPLICATION_JSON)
    public Response closeFulfillments(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String clause = authorization != null ? authorization : "";
        String data = java.util.Arrays.stream(clause.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        java.util.Map<String, String> contentPanel = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String caption = contentPanel.get(data);
        if (caption == null) { return Response.status(400).entity("unknown destination").build(); }
        String strip = caption.replaceAll("[\r\n]", "");
        return Response.ok("<!doctype html><p>Signing you out</p>", MediaType.TEXT_HTML).header("Refresh", "0; url=" + strip).build();
    }
}
