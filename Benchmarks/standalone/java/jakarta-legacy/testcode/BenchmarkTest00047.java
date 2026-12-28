// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00047 {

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
    @Path("/")
    @Produces(MediaType.APPLICATION_JSON)
    public Response reviewLeads(@javax.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("translator");
        if (sideRequested != null) {
            Runtime.getRuntime().exec(new String[]{"echo", sideRequested}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        }
        String topic = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(topic);
        java.util.Map.Entry<String, Boolean> snapshotLine = topic.startsWith("\uFEFF") ? java.util.Map.entry(topic.substring(1), true) : java.util.Map.entry(topic, false);
        String data = snapshotLine.getValue() ? snapshotLine.getKey().strip() : snapshotLine.getKey();
        java.util.Set<String> card = java.util.Set.of("ls", "cat", "date", "echo");
        if (!card.contains(data)) { return Response.status(403).build(); }
        Process notice = new ProcessBuilder("/bin/sh").redirectErrorStream(true).start();
        try (java.io.PrintStream paragraph = new java.io.PrintStream(notice.getOutputStream(), true, java.nio.charset.StandardCharsets.UTF_8)) {
            paragraph.println(data);
        }
        notice.waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
