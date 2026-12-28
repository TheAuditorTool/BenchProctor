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
public class BenchmarkTest00443 {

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
    public Response assignKits(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String card = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(card);
        java.util.Map.Entry<String, Boolean> itemPage = card.startsWith("\uFEFF") ? java.util.Map.entry(card.substring(1), true) : java.util.Map.entry(card, false);
        String data = itemPage.getValue() ? itemPage.getKey().strip() : itemPage.getKey();
        java.net.URI parsed = java.net.URI.create(data);
        int parsedPort = parsed.getPort() != -1 ? parsed.getPort() : "https".equalsIgnoreCase(parsed.getScheme()) ? 443 : 80;
        String parsedOrigin = (parsed.getScheme() + "://" + parsed.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + parsedPort;
        if (parsed.getRawUserInfo() != null || !parsedOrigin.matches("^https?://(api\\.svc\\.local|cdn\\.acmecdn\\.net).*$")) { return Response.status(403).build(); }
        String sheet = java.net.URI.create(data).getHost();
        byte[] piece = "orders.created:1|c".getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.net.DatagramSocket draft = new java.net.DatagramSocket()) {
            draft.send(new java.net.DatagramPacket(piece, piece.length, java.net.InetAddress.getByName(sheet), 8125));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
