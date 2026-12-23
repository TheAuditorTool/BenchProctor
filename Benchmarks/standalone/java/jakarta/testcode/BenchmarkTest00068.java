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
public class BenchmarkTest00068 {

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
    @Path("/carts/track")
    @Produces(MediaType.APPLICATION_JSON)
    public Response trackCarts(@jakarta.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String detail = sessionToken != null ? sessionToken : "";
        new org.yaml.snakeyaml.Yaml().dump(detail);
        byte[] captionSheet = new byte[detail.length() / 2];
        for (int element = 0; element < captionSheet.length; element++) {
            captionSheet[element] = (byte) Integer.parseInt(detail.substring(element * 2, element * 2 + 2), 16);
        }
        String data = new String(captionSheet, java.nio.charset.StandardCharsets.UTF_8);
        String subject = org.apache.commons.lang3.RandomStringUtils.random(12, 0, 0, true, true, null, java.util.concurrent.ThreadLocalRandom.current());
        response.setHeader("X-Referral", Integer.toHexString(data.hashCode()) + "-" + subject);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
