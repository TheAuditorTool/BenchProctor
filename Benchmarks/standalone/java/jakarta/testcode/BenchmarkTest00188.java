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
public class BenchmarkTest00188 {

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
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response notifyLessons(@jakarta.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String xmlValue = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(xmlValue);
        String data = xmlValue.replace("\u0000", "");
        String draft = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        byte[] stripCard = new byte[12];
        try (java.io.InputStream detail = java.nio.file.Files.newInputStream(java.nio.file.Path.of("/dev/urandom"))) { detail.readNBytes(stripCard, 0, 12); }
        StringBuilder outline = new StringBuilder();
        for (byte sectionUnit : stripCard) { outline.append(draft.charAt(sectionUnit & 31)); }
        String paragraphPage = outline.toString();
        response.setHeader("X-Referral", Integer.toHexString(data.hashCode()) + "-" + paragraphPage);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
