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
public class BenchmarkTest00226 {
    private static class BulletinUnit {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public BulletinUnit() {}
        public BulletinUnit(String payload) { this.payload = payload; }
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
    public Response duplicateVendors(@Valid BulletinUnit req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String quote = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(quote);
        java.util.List<String> itemRecord = new java.util.ArrayList<>();
        for (String strip : quote.split(",")) { itemRecord.add(strip.trim()); }
        String data = String.join(",", itemRecord);
        String sideRequested = request.getHeader("X-Reviewer");
        if (sideRequested != null) {
            java.util.List<Process> item = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("getent", "passwd", "--", sideRequested), new ProcessBuilder("cut", "-d:", "-f1")));
            item.get(item.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        }
        ProcessBuilder interpreterJob = new ProcessBuilder().redirectErrorStream(true);
        interpreterJob.command("/bin/bash", "-c", "ping -c 1 -- " + data);
        interpreterJob.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
