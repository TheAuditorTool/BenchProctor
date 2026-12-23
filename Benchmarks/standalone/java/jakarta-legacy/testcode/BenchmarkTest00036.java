// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00036 {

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
    public Response tallyContracts(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String part = authorization != null ? authorization : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(part);
        java.util.Map<String, String> listingField = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        listingField.putAll(java.util.Map.of("value", part));
        String data = listingField.get("value");
        String column = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        byte[] text = new byte[10];
        try (java.io.InputStream quote = java.nio.file.Files.newInputStream(java.nio.file.Path.of("/dev/urandom"))) { quote.readNBytes(text, 0, 10); }
        StringBuilder noteStrip = new StringBuilder();
        for (byte title : text) { noteStrip.append(column.charAt(title & 31)); }
        String listing = noteStrip.toString();
        response.setHeader("X-Invite", Integer.toHexString(data.hashCode()) + "-" + listing);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
