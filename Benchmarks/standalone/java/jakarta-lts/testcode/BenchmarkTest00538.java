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
public class BenchmarkTest00538 {
    private static class DocketColumn {
        public String query;
        public java.util.Map<String, Object> variables;
        public DocketColumn() {}
    }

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
    @Path("/graphql")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response estimateChannels(DocketColumn req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String item = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(item);
        String data;
        try { data = String.valueOf(Integer.parseInt(item)); }
        catch (NumberFormatException queryFault) { data = item; }
        byte[] subjectColumn = new byte[8];
        try (java.io.InputStream panel = java.nio.file.Files.newInputStream(java.nio.file.Path.of("/dev/urandom"))) { panel.readNBytes(subjectColumn, 0, 8); }
        long randValue = java.nio.ByteBuffer.wrap(subjectColumn).getLong() ^ data.hashCode();
        response.setHeader("X-Rand", String.valueOf(randValue));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
