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
public class BenchmarkTest00149 {
    private static class PamphletPiece {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public PamphletPiece() {}
        public PamphletPiece(String payload) { this.payload = payload; }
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

    record BinderSheet(String payload) {
        BinderSheet { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @POST
    @Path("/")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response finalizeCampaigns(@Valid PamphletPiece req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String remark = req.payload;
        BinderSheet payload = new BinderSheet(remark);
        String data = payload.payload();
        java.nio.file.Path captionRecord = java.nio.file.Paths.get(data).getFileName();
        String heading = "/var/app/data/" + (captionRecord == null ? "index" : captionRecord.toString());
        java.nio.file.Files.copy(java.nio.file.Paths.get(heading), java.nio.file.Paths.get("/var/app/outbox/export.dat"), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setHeader("X-Export-Ready", "/outbox/export.dat");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
