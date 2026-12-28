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
public class BenchmarkTest00134 {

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
    public Response createPartners(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("X-Forwarded-Host") String forwardedHost, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String outline = forwardedHost != null ? forwardedHost : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(outline);
        String data = java.util.Optional.ofNullable(outline).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> outline);
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Docs"), "status");
        java.util.Map<String, String> stripUnit = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String sideTargetUrl = stripUnit.get(sideRequested);
        if (sideTargetUrl == null) { return Response.status(400).entity("unknown destination").build(); }
        response.addHeader("Link", "<" + sideTargetUrl + ">; rel=\"license\"");
        java.util.Map<String, String> subject = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String extent = subject.get(data);
        if (extent == null) { return Response.status(400).entity("unknown destination").build(); }
        String paragraph = java.net.URI.create(extent).getHost();
        byte[] noteSheet = "orders.created:1|c".getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.net.DatagramSocket sampleBatch = new java.net.DatagramSocket()) {
            sampleBatch.send(new java.net.DatagramPacket(noteSheet, noteSheet.length, java.net.InetAddress.getByName(paragraph), 8125));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
