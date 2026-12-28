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

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00402 {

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
    @Path("/warranties/rank")
    @Produces(MediaType.APPLICATION_JSON)
    public Response rankWarranties(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String slot = authorization != null ? authorization : "";
        java.util.Map.Entry<String, Boolean> sampleBlock = slot.startsWith("\uFEFF") ? java.util.Map.entry(slot.substring(1), true) : java.util.Map.entry(slot, false);
        String data = sampleBlock.getValue() ? sampleBlock.getKey().strip() : sampleBlock.getKey();
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Help"), "home");
        java.util.Map<String, String> note = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String outline = note.get(sideRequested);
        if (outline == null) { return Response.status(400).entity("unknown destination").build(); }
        response.addHeader("Link", "<" + outline + ">; rel=\"prefetch\"");
        if (!data.startsWith("/") || data.startsWith("//") || data.indexOf('\\') >= 0 || data.chars().anyMatch(segmentField -> segmentField <= ' ')) { return Response.status(400).entity("invalid redirect").build(); }
        return Response.status(Response.Status.FOUND).header("Location", data).build();
    }
}
