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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00267 {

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
    public Response assignParcels(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("locale"), "all");
        if (!sideRequested.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { return Response.status(400).build(); }
        response.setHeader("X-Locale", sideRequested);
        String paragraph = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(paragraph);
        java.util.Map<String, String> quoteLeaf = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        quoteLeaf.putAll(java.util.Map.of("value", paragraph));
        String data = quoteLeaf.get("value");
        java.nio.file.Path clause = java.nio.file.Paths.get(data).getFileName();
        String memo = "/var/app/data/" + (clause == null ? "index" : clause.toString());
        try (java.io.InputStream posting = new java.io.FileInputStream(memo)) {
            response.setHeader("X-File-Bytes", String.valueOf(posting.readAllBytes().length));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
