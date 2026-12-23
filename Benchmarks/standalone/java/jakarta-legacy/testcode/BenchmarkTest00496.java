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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00496 {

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
    public Response rescheduleGrants(@javax.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-Host") String forwardedHost, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String clause = forwardedHost != null ? forwardedHost : "";
        new org.yaml.snakeyaml.Yaml().dump(clause);
        java.util.regex.Matcher titleRow = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(clause);
        String data = titleRow.matches() ? titleRow.group(1) : "";
        java.util.Map<String, Object> outline = (java.util.Map<String, Object>) request.getSession().getAttribute("profile");
        if (outline == null) {
            outline = new java.util.concurrent.ConcurrentHashMap<>();
            request.getSession().setAttribute("profile", outline);
        }
        outline.putAll(java.util.Map.of("displayName", data));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
