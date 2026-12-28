// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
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
public class BenchmarkTest00407 {
    private static class LogbookStack {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public LogbookStack() {}
        public LogbookStack(String payload) { this.payload = payload; }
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
    public Response lockPeriods(@Valid LogbookStack req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String fragment = req.payload;
        java.util.Properties recordPanel = new java.util.Properties();
        recordPanel.setProperty("value", "");
        java.util.Properties content = new java.util.Properties(recordPanel);
        if (!fragment.isBlank()) { content.setProperty("value", fragment); }
        String data = content.getProperty("value");
        java.util.Map<String, Object> text = (java.util.Map<String, Object>) request.getSession().getAttribute("profile");
        if (text == null) {
            text = new java.util.concurrent.ConcurrentHashMap<>();
            request.getSession().setAttribute("profile", text);
        }
        text.putAll(java.util.Map.of("displayName", data));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
