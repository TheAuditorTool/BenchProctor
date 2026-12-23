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
public class BenchmarkTest00091 {
    private static class VolumeItem {
        public String query;
        public java.util.Map<String, Object> variables;
        public VolumeItem() {}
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
    public Response reassignInvoices(VolumeItem req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String snapshot = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(snapshot);
        java.util.regex.Matcher detailExtent = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(snapshot);
        String data = detailExtent.matches() ? detailExtent.group(1) : "";
        java.security.MessageDigest title = java.security.MessageDigest.getInstance("MD5");
        java.security.DigestInputStream excerpt = new java.security.DigestInputStream(new java.io.ByteArrayInputStream(data.getBytes(java.nio.charset.StandardCharsets.UTF_8)), title);
        excerpt.transferTo(java.io.OutputStream.nullOutputStream());
        response.setHeader("X-Content-Digest", java.util.Base64.getEncoder().encodeToString(title.digest()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
