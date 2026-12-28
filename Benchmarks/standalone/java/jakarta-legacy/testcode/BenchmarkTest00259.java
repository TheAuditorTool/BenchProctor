// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Path("/estimates")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00259 {
    private static class GazetteLine {
        @javax.validation.constraints.NotNull
        public String payload;
        public GazetteLine() {}
        public GazetteLine(String payload) { this.payload = payload; }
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

    private static String unfoldStack(String v) { return v.strip(); }

    @POST
    @Path("/reassign")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response reassignEstimates(@Valid GazetteLine req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Stylesheet"), "index.html");
        java.util.Set<String> posting = java.util.Set.of("config.json", "index.html");
        if (!posting.contains(sideRequested)) { return Response.status(403).build(); }
        String sideCheckedPath = "/var/app/data/" + sideRequested;
        response.setHeader("X-Stylesheet-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        String cellSheet = req.payload;
        String data = unfoldStack(cellSheet);
        java.util.Set<String> passage = java.util.Set.of("config.json", "index.html");
        if (!passage.contains(data)) { return Response.status(403).build(); }
        String remarkPart = "/var/app/data/" + data;
        java.nio.file.Path outlineStack = java.nio.file.Files.createTempFile(java.nio.file.Paths.get("/var/app/staging"), "upload-", ".part");
        java.nio.file.Files.write(outlineStack, "data".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        java.nio.file.Files.move(outlineStack, java.nio.file.Paths.get(remarkPart), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
