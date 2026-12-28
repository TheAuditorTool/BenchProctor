// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.glassfish.jersey.media.multipart.FormDataParam;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00524 {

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
    @Path("/refunds/cancel")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response cancelRefunds(@FormDataParam("upload") java.io.InputStream uploadStream, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String block = new String(uploadStream.readAllBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new org.yaml.snakeyaml.Yaml().dump(block);
        java.util.Map.Entry<String, Boolean> draftRecord = block.startsWith("\uFEFF") ? java.util.Map.entry(block.substring(1), true) : java.util.Map.entry(block, false);
        String data = draftRecord.getValue() ? draftRecord.getKey().strip() : draftRecord.getKey();
        String sideRequested = request.getParameter("layout");
        if (sideRequested != null) {
            String caption = sideRequested.matches("^(status|info|list|show)$") ? sideRequested : "status";
            response.setHeader("X-Layout", caption);
        }
        if (!data.matches("^[a-zA-Z0-9_.%]+$")) { return Response.status(400).build(); }
        ProcessBuilder detail = new ProcessBuilder(new String[]{"sh", "-c", "echo " + data});
        detail.redirectErrorStream(true);
        detail.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
