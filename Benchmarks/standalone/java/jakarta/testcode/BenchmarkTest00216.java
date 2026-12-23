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
public class BenchmarkTest00216 {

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
    public Response mergeTransfers(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String heading = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(heading);
        java.util.Map.Entry<String, Boolean> fieldLine = heading.startsWith("\uFEFF") ? java.util.Map.entry(heading.substring(1), true) : java.util.Map.entry(heading, false);
        String data = fieldLine.getValue() ? fieldLine.getKey().strip() : fieldLine.getKey();
        String cookieValue = java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8);
        return Response.ok("{\"ok\":1}", MediaType.APPLICATION_JSON).header("Set-Cookie", "session=" + cookieValue + "; Path=/; HttpOnly; SameSite=Strict").build();
    }
}
