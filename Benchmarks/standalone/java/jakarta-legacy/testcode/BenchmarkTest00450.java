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
public class BenchmarkTest00450 {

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
    public Response reserveRefunds(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String text = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String fieldGroup = text.indexOf(':') >= 0 ? text.substring(0, text.indexOf(':')) : text;
        new org.yaml.snakeyaml.Yaml().dump(fieldGroup);
        java.util.Map<String, String> passage = java.util.Map.of("value", fieldGroup);
        String data = passage.getOrDefault("value", "");
        java.nio.file.Path phrase = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path contentPanel = phrase.resolve(data).normalize();
        if (!contentPanel.startsWith(phrase)) { return Response.status(403).build(); }
        String fieldSheet = contentPanel.toString();
        return Response.ok(new java.io.File(fieldSheet), MediaType.APPLICATION_OCTET_STREAM).build();
    }
}
