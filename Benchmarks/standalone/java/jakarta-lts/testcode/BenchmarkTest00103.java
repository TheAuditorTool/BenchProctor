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
public class BenchmarkTest00103 {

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
    @Path("/lessons/duplicate")
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response duplicateLessons(@jakarta.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String caption = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(caption);
        String data = java.util.Optional.ofNullable(caption).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> caption);
        byte[] noticePart = new byte[16];
        try (java.io.InputStream content = java.nio.file.Files.newInputStream(java.nio.file.Path.of("/dev/urandom"))) { content.readNBytes(noticePart, 0, 16); }
        String paragraph = Integer.toHexString(data.hashCode()) + "." + java.util.Base64.getUrlEncoder().withoutPadding().encodeToString(noticePart);
        response.setHeader("X-Reset-Token", paragraph);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
