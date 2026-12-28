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

@Path("/benefits")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00336 {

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
    @Path("/review")
    @Produces(MediaType.APPLICATION_JSON)
    public Response reviewBenefits(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String posting = referer != null ? referer : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(posting);
        String data;
        switch (posting.isEmpty() ? '\0' : posting.charAt(0)) {
            case '\uFEFF': data = posting.substring(1); break;
            case ' ': case '\t': data = posting.strip(); break;
            default: data = posting; break;
        }
        String cookieValue = java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("Set-Cookie", "__Host-session=" + cookieValue + "; Path=/; Secure; HttpOnly; SameSite=Strict");
        String sideRequested = request.getParameter("region");
        if (sideRequested != null) {
            String sideCookieValue = java.net.URLEncoder.encode(sideRequested, java.nio.charset.StandardCharsets.UTF_8);
            response.addHeader("Set-Cookie", "__Host-region=" + sideCookieValue + "; Path=/; Secure; HttpOnly; SameSite=Strict");
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
