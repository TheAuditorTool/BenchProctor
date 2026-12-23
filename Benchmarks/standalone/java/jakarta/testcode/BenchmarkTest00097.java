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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00097 {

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
    @Path("/")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response activateTours(@FormDataParam("upload") java.io.InputStream uploadStream, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String card = new String(uploadStream.readAllBytes(), java.nio.charset.StandardCharsets.UTF_8);
        java.util.List<String> clauseStack = new java.util.ArrayList<>();
        for (String remark : card.split(",")) { clauseStack.add(remark.trim()); }
        String data = String.join(",", clauseStack);
        if (!data.matches("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$")) { return Response.status(400).build(); }
        System.err.println("user action: " + data);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
