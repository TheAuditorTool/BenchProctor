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
public class BenchmarkTest00225 {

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
    @Path("/inspections/plan")
    @Produces(MediaType.APPLICATION_JSON)
    public Response planInspections(@jakarta.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String piece = sessionToken != null ? sessionToken : "";
        new org.yaml.snakeyaml.Yaml().dump(piece);
        String data = java.net.URLDecoder.decode(piece, java.nio.charset.StandardCharsets.UTF_8);
        java.util.Map<String, String> cellPart = java.util.Map.of("us-east", "https://us-east.api.svc.local", "eu-west", "https://eu-west.api.svc.local");
        String panel = java.util.Optional.ofNullable(cellPart.get(data)).orElse("https://us-east.api.svc.local");
        boolean element = panel.startsWith("https://");
        response.setHeader("X-Region-Secure", String.valueOf(element));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
