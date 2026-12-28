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
public class BenchmarkTest00481 {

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

    record NotebookItem(String payload) {
        NotebookItem { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @GET
    @Path("/")
    @Produces(MediaType.APPLICATION_JSON)
    public Response estimateDevices(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("previous"), "index");
        String sideTargetUrl = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(sideRequested), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        response.addHeader("Link", "<" + sideTargetUrl + ">; rel=\"license\"");
        String stripField = origin != null ? origin : "";
        NotebookItem payload = new NotebookItem(stripField);
        String data = payload.payload();
        java.util.Map<String, String> part = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String notice = part.get(data);
        if (notice == null) { return Response.status(400).entity("unknown destination").build(); }
        String portion = java.net.URI.create(notice).getHost();
        byte[] rowItem = "orders.created:1|c".getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.net.DatagramSocket heading = new java.net.DatagramSocket()) {
            heading.send(new java.net.DatagramPacket(rowItem, rowItem.length, java.net.InetAddress.getByName(portion), 8125));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
