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

@Path("/guests")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00306 {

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
    @Path("/show")
    @Produces(MediaType.APPLICATION_JSON)
    public Response showGuests(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String piece = origin != null ? origin : "";
        new org.yaml.snakeyaml.Yaml().dump(piece);
        java.util.List<String> sectionUnit = new java.util.ArrayList<>();
        for (String panel : piece.split(",")) { sectionUnit.add(panel.trim()); }
        String data = String.join(",", sectionUnit);
        String outline;
        try (java.util.Scanner entry = new java.util.Scanner(data)) {
            outline = entry.findInLine("TCK-[0-9]{6}");
        }
        if (outline != null) {
            String draftEntry = outline.substring(4);
            response.setHeader("X-Ticket-Number", draftEntry);
        } else { return Response.status(400).entity("no ticket reference").build(); }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
