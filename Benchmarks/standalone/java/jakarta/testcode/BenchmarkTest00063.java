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

@Path("/devices")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00063 {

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
    @Path("/reopen")
    @Produces(MediaType.APPLICATION_JSON)
    public Response reopenDevices(@jakarta.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String draft = sessionToken != null ? sessionToken : "";
        java.util.function.Function<String,String> clauseBlock = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = clauseBlock.apply(draft);
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Theme"), "all");
        if (!sideRequested.matches("^[a-zA-Z0-9_.%]+$")) { return Response.status(400).build(); }
        response.setHeader("X-Theme", sideRequested);
        java.util.List<Process> remark = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("getent", "passwd", "--", data), new ProcessBuilder("cut", "-d:", "-f1")));
        remark.get(remark.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
