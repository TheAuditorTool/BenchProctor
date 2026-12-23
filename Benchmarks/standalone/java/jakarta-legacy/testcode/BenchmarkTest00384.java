// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00384 {
    private static class LeafletLeaf {
        @javax.validation.constraints.NotNull
        public String payload;
        public LeafletLeaf() {}
        public LeafletLeaf(String payload) { this.payload = payload; }
    }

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
    @Path("/")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response reviewLocations(@Valid LeafletLeaf req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String title = req.payload;
        java.util.regex.Matcher postingSlip = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(title);
        String data = postingSlip.matches() ? postingSlip.group(1) : "";
        java.util.List<String> column = new java.util.ArrayList<>(java.util.Arrays.asList("ABCDEFGHJKLMNPQRSTUVWXYZ23456789".split("")));
        java.util.Collections.shuffle(column, new java.security.SecureRandom());
        String part = String.join("", column.subList(0, 10));
        response.setHeader("X-Invite", Integer.toHexString(data.hashCode()) + "-" + part);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
