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

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00393 {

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
    @Path("/leads/cancel")
    @Produces(MediaType.APPLICATION_JSON)
    public Response cancelLeads(@jakarta.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("format"), "all");
        if (!sideRequested.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { return Response.status(400).build(); }
        response.setHeader("X-Format", sideRequested);
        String fragment = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(fragment);
        java.util.Map<String, String> sheetPage = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        sheetPage.putAll(java.util.Map.of("value", fragment));
        String data = sheetPage.get("value");
        java.nio.file.Path portion = java.nio.file.Paths.get(data).getFileName();
        String outline = "/var/app/data/" + (portion == null ? "index" : portion.toString());
        return Response.ok(new java.io.File(outline), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
