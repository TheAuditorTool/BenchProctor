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
public class BenchmarkTest00318 {
    private static class RegisterGroup {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public RegisterGroup() {}
        public RegisterGroup(String payload) { this.payload = payload; }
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
    public Response suspendPrices(@Valid RegisterGroup req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String remark = req.payload;
        java.util.Map<String, Object> blockLot = (java.util.Map<String, Object>) request.getSession().getAttribute("profile");
        if (blockLot == null) {
            blockLot = new java.util.concurrent.ConcurrentHashMap<>();
            request.getSession().setAttribute("profile", blockLot);
        }
        blockLot.putAll(java.util.Map.of("displayName", remark));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
