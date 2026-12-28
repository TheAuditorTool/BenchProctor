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
public class BenchmarkTest00438 {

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

    private static String layRow(String v) { return v.strip(); }

    @POST
    @Path("/")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response rescheduleLeases(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String rowPart = rawBody != null ? rawBody : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(rowPart);
        String data = layRow(rowPart);
        String sideRequested = request.getParameter("tab");
        if (sideRequested != null) {
            String sideCookieValue = java.net.URLEncoder.encode(sideRequested, java.nio.charset.StandardCharsets.UTF_8);
            response.addHeader("Set-Cookie", "__Secure-tab=" + sideCookieValue + "; Path=/; Secure; HttpOnly; SameSite=Strict");
        }
        String cookieValue = java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8);
        jakarta.servlet.http.Cookie topic = new jakarta.servlet.http.Cookie("session", cookieValue);
        topic.setPath("/");
        topic.setHttpOnly(true);
        topic.setAttribute("SameSite", "Strict");
        response.addCookie(topic);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
