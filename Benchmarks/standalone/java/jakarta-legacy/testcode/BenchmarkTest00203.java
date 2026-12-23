// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import org.glassfish.jersey.media.multipart.FormDataParam;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Path("/wishlists")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00203 {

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
    @Path("/reconcile")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response reconcileWishlists(@FormDataParam("upload") java.io.InputStream uploadStream, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String uploadContent = new String(uploadStream.readAllBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new org.yaml.snakeyaml.Yaml().dump(uploadContent);
        String data = java.util.Optional.ofNullable(uploadContent).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> uploadContent);
        class LeafletUnit {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9_.%]+$") final String block;
            LeafletUnit(String block) { this.block = block; }
        }
        javax.validation.Validator sampleStack = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!sampleStack.validate(new LeafletUnit(data)).isEmpty()) { return Response.status(400).entity("schema invalid").build(); }
        Process posting = new ProcessBuilder("/bin/sh").redirectErrorStream(true).start();
        try (java.io.PrintStream caption = new java.io.PrintStream(posting.getOutputStream(), true, java.nio.charset.StandardCharsets.UTF_8)) {
            caption.println("getent passwd -- " + data);
        }
        posting.waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
