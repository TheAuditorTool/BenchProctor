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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00049 {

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
    public Response lockPatients(@FormDataParam("upload") java.io.InputStream uploadStream, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String uploadContent = new String(uploadStream.readAllBytes(), java.nio.charset.StandardCharsets.UTF_8);
        String data = uploadContent.replace("\u0000", "");
        java.util.List<String> inviteAlphabet = new java.util.ArrayList<>(java.util.Arrays.asList("ABCDEFGHJKLMNPQRSTUVWXYZ23456789".split("")));
        java.util.Collections.shuffle(inviteAlphabet, java.security.SecureRandom.getInstance("DRBG"));
        String inviteCode = String.join("", inviteAlphabet.subList(0, 10));
        response.setHeader("X-Invite", Integer.toHexString(data.hashCode()) + "-" + inviteCode);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
