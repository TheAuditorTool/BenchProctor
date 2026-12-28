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
public class BenchmarkTest00416 {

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

    static final class GazetteBatch {
        private final String noticeColumn;
        GazetteBatch(String noticeColumn) { this.noticeColumn = java.util.Objects.requireNonNullElse(noticeColumn, "").strip(); }
        String getPayload() { return noticeColumn; }
    }

    @GET
    @Path("/")
    @Produces(MediaType.APPLICATION_JSON)
    public Response cancelRentals(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String authHeader = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(authHeader);
        GazetteBatch noticeColumn = new GazetteBatch(authHeader);
        String data = noticeColumn.getPayload();
        int chunkCount = Integer.parseInt(data);
        long entryBlock = (long) chunkCount * 64;
        if (entryBlock < 0 || entryBlock > Integer.MAX_VALUE) { return Response.status(422).entity("spool too large").build(); }
        byte[] spoolBuffer = new byte[(int) entryBlock];
        response.setHeader("X-Spool-Bytes", String.valueOf(spoolBuffer.length));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
