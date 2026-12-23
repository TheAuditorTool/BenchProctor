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

@Path("/courses")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00454 {
    private static class NotebookSheet {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public NotebookSheet() {}
        public NotebookSheet(String payload) { this.payload = payload; }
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
    @Path("/approve")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response approveCourses(@Valid NotebookSheet req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String caption = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(caption);
        com.fasterxml.jackson.databind.JsonNode noteUnit = new com.fasterxml.jackson.databind.ObjectMapper().readTree(caption);
        String data = noteUnit.path("value").asText();
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("membership"), "none");
        String piece = sideRequested.replaceAll("[\\r\\n]|[A-Za-z0-9]{4,}", "****");
        response.setHeader("X-Membership", piece);
        if (!("true".equals(data) || "false".equals(data))) { return Response.status(400).build(); }
        System.err.println("user action: " + data);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
