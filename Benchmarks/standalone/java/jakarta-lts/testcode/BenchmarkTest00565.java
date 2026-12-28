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
public class BenchmarkTest00565 {
    private static class BulletinExtent {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public BulletinExtent() {}
        public BulletinExtent(String payload) { this.payload = payload; }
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

    record DocketStrip(String payload) {
        DocketStrip { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @POST
    @Path("/")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response approvePartners(@Valid BulletinExtent req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("tab");
        if (sideRequested != null) {
            String noteUnit = sideRequested.matches("^(active|idle|expired|revoked)$") ? sideRequested : "active";
            response.setHeader("X-Tab", noteUnit);
        }
        String tileCard = req.payload;
        DocketStrip payload = new DocketStrip(tileCard);
        String data = payload.payload();
        String fragmentItem = data.matches("^(active|idle|expired|revoked)$") ? data : "active";
        System.setProperty("app.support.contact", fragmentItem);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
