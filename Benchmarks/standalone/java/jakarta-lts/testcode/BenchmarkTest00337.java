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
public class BenchmarkTest00337 {
    private static class RegisterField {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public RegisterField() {}
        public RegisterField(String payload) { this.payload = payload; }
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
    public Response prioritizeBatches(@Valid RegisterField req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String section = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(section);
        java.util.List<String> extentSheet = new java.util.ArrayList<>();
        for (String piece : section.split(",")) { extentSheet.add(piece.trim()); }
        String data = String.join(",", extentSheet);
        String sideRequested = request.getHeader("X-Reviewer");
        if (sideRequested != null) {
            java.util.List<Process> memo = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("getent", "passwd", "--", sideRequested), new ProcessBuilder("cut", "-d:", "-f1")));
            memo.get(memo.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        }
        java.util.Set<String> quote = java.util.Set.of("ls", "cat", "date", "echo");
        if (!quote.contains(data)) { return Response.status(403).build(); }
        ProcessBuilder interpreterJob = new ProcessBuilder().redirectErrorStream(true);
        interpreterJob.command(data);
        interpreterJob.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
