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

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00395 {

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
    @Path("/vouchers/list")
    @Produces(MediaType.APPLICATION_JSON)
    public Response listVouchers(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sample = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(sample);
        java.util.Map<String, String> postingPiece = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        postingPiece.putAll(java.util.Map.of("value", sample));
        String data = postingPiece.get("value");
        String sideRequested = request.getParameter("opacity");
        if (sideRequested != null) {
            double caption;
            try { caption = Double.parseDouble(sideRequested); }
            catch (NumberFormatException networkIssue) { return Response.status(400).build(); }
            String extent = String.valueOf(caption);
            response.setHeader("X-Opacity", extent);
        }
        if (!("true".equals(data) || "false".equals(data))) { return Response.status(400).build(); }
        try (jdk.jshell.JShell snippetShell = jdk.jshell.JShell.builder().executionEngine("local").build()) {
            java.util.List<jdk.jshell.SnippetEvent> snippetEvents = snippetShell.eval(data);
            response.setHeader("X-Code-Result", snippetEvents.isEmpty() ? "" : String.valueOf(snippetEvents.get(0).value()));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
