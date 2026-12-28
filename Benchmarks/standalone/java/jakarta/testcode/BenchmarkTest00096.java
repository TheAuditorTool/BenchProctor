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

@Path("/registrations")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00096 {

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
    @Path("/reopen")
    @Produces(MediaType.APPLICATION_JSON)
    public Response reopenRegistrations(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String piece = origin != null ? origin : "";
        new org.yaml.snakeyaml.Yaml().dump(piece);
        java.util.List<String> partEntry = new java.util.ArrayList<>();
        for (String card : piece.split(",")) { partEntry.add(card.trim()); }
        String data = String.join(",", partEntry);
        String text;
        try (java.util.Scanner entry = new java.util.Scanner(data)) {
            text = entry.findInLine("TCK-[0-9]{6}");
        }
        String quoteRow = text.substring(4);
        response.setHeader("X-Ticket-Number", quoteRow);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
