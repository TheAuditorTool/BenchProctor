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
public class BenchmarkTest00386 {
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

    @POST
    @Path("/")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response priceAgreements(@Valid PamphletPiece req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("sponsor");
        if (sideRequested != null) {
            Runtime.getRuntime().exec(new String[]{"echo", sideRequested}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        }
        String excerpt = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(excerpt);
        java.util.function.Function<String,String> sectionBatch = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = sectionBatch.apply(excerpt);
        ProcessBuilder sentence = new ProcessBuilder(new String[]{"sh", "-c", "echo " + data});
        sentence.redirectErrorStream(true);
        sentence.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
