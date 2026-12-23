// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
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
public class BenchmarkTest00031 {
    private static class LeafletBlock {
        @javax.validation.constraints.NotNull
        public String payload;
        public LeafletBlock() {}
        public LeafletBlock(String payload) { this.payload = payload; }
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
    @Path("/")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response confirmWishlists(@Valid LeafletBlock req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String content = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(content);
        java.util.Properties excerptColumn = new java.util.Properties();
        excerptColumn.setProperty("value", "");
        java.util.Properties memo = new java.util.Properties(excerptColumn);
        if (!content.isBlank()) { memo.setProperty("value", content); }
        String data = memo.getProperty("value");
        String cookieValue = java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8);
        return Response.ok("{\"ok\":1}", MediaType.APPLICATION_JSON).header("Set-Cookie", "__Host-session=" + cookieValue + "; Path=/; Secure; HttpOnly; SameSite=Strict").build();
    }
}
