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

@Path("/seasons")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00358 {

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
    @Path("/extend")
    @Produces(MediaType.APPLICATION_JSON)
    public Response extendSeasons(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String card = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(card);
        java.util.Map.Entry<String, Boolean> phraseSheet = card.startsWith("\uFEFF") ? java.util.Map.entry(card.substring(1), true) : java.util.Map.entry(card, false);
        String data = phraseSheet.getValue() ? phraseSheet.getKey().strip() : phraseSheet.getKey();
        java.util.Map<String, String> title = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String sheet = title.get(data);
        if (sheet == null) { return Response.status(400).entity("unknown destination").build(); }
        String piece = java.net.URI.create(sheet).getHost();
        byte[] pageSlip = "orders.created:1|c".getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.net.DatagramSocket excerptLot = new java.net.DatagramSocket()) {
            excerptLot.send(new java.net.DatagramPacket(pageSlip, pageSlip.length, java.net.InetAddress.getByName(piece), 8125));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
