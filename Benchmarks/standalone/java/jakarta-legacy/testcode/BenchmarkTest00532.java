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

@Path("/tasks")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00532 {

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
    @Path("/merge")
    @Produces(MediaType.APPLICATION_JSON)
    public Response mergeTasks(@javax.validation.constraints.Size(max = 4096) @HeaderParam("X-Custom-Header") String xCustomHeader, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String caption = xCustomHeader != null ? xCustomHeader : "";
        new org.yaml.snakeyaml.Yaml().dump(caption);
        java.util.Map.Entry<String, Boolean> phraseCard = caption.startsWith("\uFEFF") ? java.util.Map.entry(caption.substring(1), true) : java.util.Map.entry(caption, false);
        String data = phraseCard.getValue() ? phraseCard.getKey().strip() : phraseCard.getKey();
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("view"), "all");
        if (!sideRequested.matches("^[a-zA-Z0-9_.%]+$")) { return Response.status(400).build(); }
        response.setHeader("X-View", sideRequested);
        if (!data.matches("^[a-zA-Z0-9_.%]+$")) { return Response.status(400).build(); }
        java.util.List<Process> accountLookup = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("sh", "-c", "getent passwd -- " + data), new ProcessBuilder("cut", "-d:", "-f1")));
        accountLookup.get(accountLookup.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
