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
public class BenchmarkTest00306 {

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
    public Response mergeQuotes(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("User-Agent") String userAgent, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String snapshotPart = userAgent != null ? userAgent : "";
        String data = snapshotPart.substring(0, Math.min(snapshotPart.length(), 1048576));
        String pageStrip = data.matches("^(config|data|index|schema)$") ? data : "config";
        try (java.io.InputStream portionStack = new java.io.FileInputStream("/var/app/data/" + pageStrip)) {
            response.setHeader("X-File-Bytes", String.valueOf(portionStack.readAllBytes().length));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
