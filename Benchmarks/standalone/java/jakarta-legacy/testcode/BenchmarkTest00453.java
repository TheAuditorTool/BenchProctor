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
public class BenchmarkTest00453 {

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
    public Response summarizePeriods(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sample = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(sample);
        String data = java.util.stream.Stream.of(sample, "default").filter(cardSheet -> !cardSheet.isBlank()).findFirst().orElse("");
        String field = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        byte[] noticeLeaf = new byte[10];
        try (java.io.InputStream remarkStack = java.nio.file.Files.newInputStream(java.nio.file.Path.of("/dev/urandom"))) { remarkStack.readNBytes(noticeLeaf, 0, 10); }
        StringBuilder remarkBlock = new StringBuilder();
        for (byte partPiece : noticeLeaf) { remarkBlock.append(field.charAt(partPiece & 31)); }
        String columnExtent = remarkBlock.toString();
        response.setHeader("X-Invite", Integer.toHexString(data.hashCode()) + "-" + columnExtent);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
