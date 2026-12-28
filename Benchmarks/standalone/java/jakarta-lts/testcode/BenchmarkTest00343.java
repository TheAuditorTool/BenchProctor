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

@Path("/teams")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00343 {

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
    @Path("/update")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response updateTeams(@FormDataParam("upload") java.io.InputStream uploadStream, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String uploadContent = new String(uploadStream.readAllBytes(), java.nio.charset.StandardCharsets.UTF_8);
        java.util.regex.Matcher page = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(uploadContent);
        String data = page.matches() ? page.group(1) : "";
        java.util.Date phraseColumn = java.util.Optional.ofNullable(new java.text.SimpleDateFormat("yyyy-MM-dd").parse(data, new java.text.ParsePosition(0))).orElse(new java.util.Date(0L));
        long heading = phraseColumn.getTime();
        response.setHeader("X-Delivery-Epoch", String.valueOf(heading));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
