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

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00048 {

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
    @Path("/warehouses/estimate")
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response estimateWarehouses(@jakarta.validation.constraints.Size(max = 4096) @FormParam("field") String field, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String posting = field != null ? field : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(posting);
        java.io.StringWriter partPage = new java.io.StringWriter();
        new java.io.PrintWriter(partPage).printf("%s", posting);
        String data = partPage.toString();
        java.util.Map<String, String> summary = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String extent = summary.get(data);
        if (extent == null) { return Response.status(400).entity("unknown destination").build(); }
        String title = java.net.URI.create(extent).getHost();
        byte[] cardRecord = "orders.created:1|c".getBytes(java.nio.charset.StandardCharsets.UTF_8);
        try (java.net.DatagramSocket content = new java.net.DatagramSocket()) {
            content.send(new java.net.DatagramPacket(cardRecord, cardRecord.length, java.net.InetAddress.getByName(title), 8125));
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
