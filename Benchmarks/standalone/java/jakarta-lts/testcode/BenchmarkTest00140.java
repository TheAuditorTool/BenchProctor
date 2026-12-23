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
public class BenchmarkTest00140 {
    private static class RegisterPanel {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public RegisterPanel() {}
        public RegisterPanel(String payload) { this.payload = payload; }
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
    public Response estimateShifts(@Valid RegisterPanel req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String strip = req.payload;
        record BulletinStack(@jakarta.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.\\-]+$") String value) {}
        jakarta.validation.Validator cardEntry = jakarta.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!cardEntry.validate(new BulletinStack(strip)).isEmpty()) { return Response.status(400).entity("schema invalid").build(); }
        java.util.Map<String, Object> remark = (java.util.Map<String, Object>) request.getSession().getAttribute("profile");
        if (remark == null) {
            remark = new java.util.concurrent.ConcurrentHashMap<>();
            request.getSession().setAttribute("profile", remark);
        }
        remark.putAll(java.util.Map.of("displayName", strip));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
