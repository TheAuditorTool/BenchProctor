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
public class BenchmarkTest00281 {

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
    @Path("/dispatches/plan")
    @Produces(MediaType.APPLICATION_JSON)
    public Response planDispatches(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-Host") String forwardedHost, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sentenceRow = forwardedHost != null ? forwardedHost : "";
        new org.yaml.snakeyaml.Yaml().dump(sentenceRow);
        java.util.Properties notePage = new java.util.Properties();
        notePage.setProperty("value", "");
        java.util.Properties listingSheet = new java.util.Properties(notePage);
        if (!sentenceRow.isBlank()) { listingSheet.setProperty("value", sentenceRow); }
        String data = listingSheet.getProperty("value");
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Format"), "all");
        if (!sideRequested.matches("^[a-zA-Z0-9 _.\\-]+$")) { return Response.status(400).build(); }
        response.setHeader("X-Format", sideRequested);
        if (!("true".equals(data) || "false".equals(data))) { return Response.status(400).build(); }
        java.util.Map<String, Object> sessionProfile = (java.util.Map<String, Object>) request.getSession().getAttribute("profile");
        if (sessionProfile == null) {
            sessionProfile = new java.util.concurrent.ConcurrentHashMap<>();
            request.getSession().setAttribute("profile", sessionProfile);
        }
        sessionProfile.putAll(java.util.Map.of("displayName", data));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
