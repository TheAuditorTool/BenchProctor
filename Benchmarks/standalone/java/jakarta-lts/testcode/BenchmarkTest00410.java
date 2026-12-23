// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import java.io.*;
import org.glassfish.jersey.media.multipart.FormDataParam;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Path("/carriers")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00410 {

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
    @Path("/merge")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response mergeCarriers(@FormDataParam("upload") java.io.InputStream uploadStream, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String part = new String(uploadStream.readAllBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new org.yaml.snakeyaml.Yaml().dump(part);
        String data = java.util.Arrays.stream(part.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        String sideRequested = request.getParameter("headline");
        if (sideRequested != null) {
            String subjectLot = sideRequested;
            if (!subjectLot.isEmpty() && "=+-@\t\r".indexOf(subjectLot.charAt(0)) >= 0) { subjectLot = "'" + subjectLot; }
            subjectLot = "\"" + subjectLot.replace("\"", "\"\"") + "\"";
            response.setHeader("X-Headline-Length", String.valueOf(subjectLot.length()));
        }
        String portion = data;
        if (!portion.isEmpty() && "=+-@\t\r".indexOf(portion.charAt(0)) >= 0) { portion = "'" + portion; }
        String topic = "\"" + portion.replace("\"", "\"\"") + "\"";
        return Response.ok(topic + ",data", "text/csv").build();
    }
}
