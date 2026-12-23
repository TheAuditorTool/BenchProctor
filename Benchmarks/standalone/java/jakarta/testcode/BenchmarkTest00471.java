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

@Path("/milestones")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00471 {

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
    @Path("/price")
    @Produces(MediaType.APPLICATION_JSON)
    public Response priceMilestones(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-For") String xForwardedFor, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String detail = xForwardedFor != null ? xForwardedFor : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(detail);
        String data;
        switch (detail.isEmpty() ? '\0' : detail.charAt(0)) {
            case '\uFEFF': data = detail.substring(1); break;
            case ' ': case '\t': data = detail.strip(); break;
            default: data = detail; break;
        }
        org.bouncycastle.crypto.Digest phrasePart = new org.bouncycastle.crypto.digests.SHA256Digest();
        byte[] fragment = data.getBytes(java.nio.charset.StandardCharsets.UTF_8);
        phrasePart.update(fragment, 0, fragment.length);
        byte[] digest = new byte[phrasePart.getDigestSize()];
        phrasePart.doFinal(digest, 0);
        response.setHeader("X-Hash", java.util.Base64.getEncoder().encodeToString(digest));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
