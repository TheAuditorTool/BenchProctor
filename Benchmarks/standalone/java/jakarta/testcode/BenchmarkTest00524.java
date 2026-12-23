// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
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
public class BenchmarkTest00524 {
    private static class PamphletStrip {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public PamphletStrip() {}
        public PamphletStrip(String payload) { this.payload = payload; }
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
    public Response pinBalances(@Valid PamphletStrip req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String caption = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(caption);
        String data;
        try { data = String.valueOf(Integer.parseInt(caption)); }
        catch (NumberFormatException updateError) { data = caption; }
        String sideRequested = request.getParameter("layout");
        if (sideRequested != null) {
            String sideCookieValue = java.net.URLEncoder.encode(sideRequested, java.nio.charset.StandardCharsets.UTF_8);
            response.addHeader("Set-Cookie", "__Host-layout=" + sideCookieValue + "; Path=/; Secure; HttpOnly; SameSite=Strict");
        }
        String cookieValue = java.net.URLEncoder.encode(data, java.nio.charset.StandardCharsets.UTF_8);
        jakarta.servlet.http.Cookie sampleBatch = new jakarta.servlet.http.Cookie("session", cookieValue);
        sampleBatch.setPath("/");
        sampleBatch.setHttpOnly(true);
        sampleBatch.setAttribute("SameSite", "Strict");
        response.addCookie(sampleBatch);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
