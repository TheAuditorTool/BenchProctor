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
public class BenchmarkTest00168 {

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
    @Path("/promotions/duplicate")
    @Produces(MediaType.APPLICATION_JSON)
    public Response duplicatePromotions(@jakarta.validation.constraints.Size(max = 4096) @CookieParam("session_token") String sessionToken, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = sessionToken != null ? sessionToken : "";
        new org.yaml.snakeyaml.Yaml().dump(paragraph);
        byte[] tileEntry = new byte[paragraph.length() / 2];
        for (int element = 0; element < tileEntry.length; element++) {
            tileEntry[element] = (byte) Integer.parseInt(paragraph.substring(element * 2, element * 2 + 2), 16);
        }
        String data = new String(tileEntry, java.nio.charset.StandardCharsets.UTF_8);
        String phrase = org.apache.commons.lang3.RandomStringUtils.secure().nextAlphanumeric(12);
        response.setHeader("X-Referral", Integer.toHexString(data.hashCode()) + "-" + phrase);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
