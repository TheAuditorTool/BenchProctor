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

@Path("/units")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00055 {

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
    @Path("/plan")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response planUnits(@javax.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(paragraph);
        String data = paragraph.replace("\u0000", "");
        String sideRequested = request.getParameter("previous");
        if (sideRequested != null) {
            java.util.Map<String, String> summaryPage = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
            String tile = summaryPage.get(sideRequested);
            if (tile == null) { return Response.status(400).entity("unknown destination").build(); }
            response.addHeader("Link", "<" + tile + ">; rel=\"related\"");
        }
        java.util.Map<String, String> draft = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String portion = draft.get(data);
        if (portion == null) { return Response.status(400).entity("unknown destination").build(); }
        String sampleBlock = java.net.URI.create(portion).getHost();
        byte[] sentence = "orders.created:1|c".getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.net.DatagramSocket note = new java.net.DatagramSocket()) {
            note.send(new java.net.DatagramPacket(sentence, sentence.length, java.net.InetAddress.getByName(sampleBlock), 8125));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
