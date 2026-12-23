// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import java.nio.file.Files;
import java.nio.file.Paths;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00335 {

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
    @Path("/memberships/notify")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response notifyMemberships(@javax.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sentence = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(sentence);
        String data = java.util.Arrays.stream(sentence.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        java.nio.file.Path sampleBlock = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path panel = sampleBlock.resolve(data).normalize();
        if (!panel.startsWith(sampleBlock)) { return Response.status(403).build(); }
        String section = panel.toString();
        Files.delete(Paths.get(section));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
