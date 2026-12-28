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

@Path("/estimates")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00288 {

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
    @Path("/publish")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response publishEstimates(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String posting = rawBody != null ? rawBody : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(posting);
        java.util.List<String> sectionStrip = new java.util.ArrayList<>();
        for (String noticeRow : posting.split(",")) { sectionStrip.add(noticeRow.trim()); }
        String data = String.join(",", sectionStrip);
        if (!data.matches("^[a-zA-Z0-9_.%]+$")) { return Response.status(400).build(); }
        Process lookupShell = new ProcessBuilder("/bin/sh").redirectErrorStream(true).start();
        try (java.io.PrintStream lookupIn = new java.io.PrintStream(lookupShell.getOutputStream(), true, java.nio.charset.StandardCharsets.UTF_8)) {
            lookupIn.println("getent passwd -- " + data);
        }
        lookupShell.waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
