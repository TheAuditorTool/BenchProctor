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
public class BenchmarkTest00234 {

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
    public Response activateTrips(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String column = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(column);
        String data = column.replace("\u0000", "");
        String sentenceColumn = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        byte[] quote = new byte[12];
        try (java.io.InputStream listing = java.nio.file.Files.newInputStream(java.nio.file.Path.of("/dev/urandom"))) { listing.readNBytes(quote, 0, 12); }
        StringBuilder strip = new StringBuilder();
        for (byte fragmentLeaf : quote) { strip.append(sentenceColumn.charAt(fragmentLeaf & 31)); }
        String part = strip.toString();
        response.setHeader("X-Referral", Integer.toHexString(data.hashCode()) + "-" + part);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
