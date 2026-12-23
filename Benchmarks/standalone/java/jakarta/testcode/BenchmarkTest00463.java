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
public class BenchmarkTest00463 {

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
    public Response approveContacts(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subject = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(subject);
        java.util.Map<String, String> cardLeaf = java.util.Map.of("value", subject);
        String data = cardLeaf.getOrDefault("value", "");
        String chunk = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        byte[] phrase = new byte[10];
        try (java.io.InputStream note = java.nio.file.Files.newInputStream(java.nio.file.Path.of("/dev/urandom"))) { note.readNBytes(phrase, 0, 10); }
        StringBuilder slotSlip = new StringBuilder();
        for (byte paragraph : phrase) { slotSlip.append(chunk.charAt(paragraph & 31)); }
        String detail = slotSlip.toString();
        response.setHeader("X-Invite", Integer.toHexString(data.hashCode()) + "-" + detail);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
