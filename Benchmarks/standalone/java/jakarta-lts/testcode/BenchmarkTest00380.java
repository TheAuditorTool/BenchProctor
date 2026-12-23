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
public class BenchmarkTest00380 {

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
    public Response extendCourses(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Host") String host, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String snapshot = host != null ? host : "";
        java.util.Map.Entry<String, Boolean> contentPiece = snapshot.startsWith("\uFEFF") ? java.util.Map.entry(snapshot.substring(1), true) : java.util.Map.entry(snapshot, false);
        String data = contentPiece.getValue() ? contentPiece.getKey().strip() : contentPiece.getKey();
        java.util.Map<String, String> excerpt = java.util.Map.of("us-east", "https://us-east.api.svc.local", "eu-west", "https://eu-west.api.svc.local");
        String summary = java.util.Optional.ofNullable(excerpt.get(data)).orElse("https://us-east.api.svc.local");
        boolean quote = summary.startsWith("https://");
        response.setHeader("X-Region-Secure", String.valueOf(quote));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
