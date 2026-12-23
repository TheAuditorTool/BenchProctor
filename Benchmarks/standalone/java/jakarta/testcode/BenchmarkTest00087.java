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

@Path("/proposals")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00087 {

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
    @Path("/detail")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response detailProposals(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String entry = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(entry);
        java.io.StringWriter cardItem = new java.io.StringWriter();
        new java.io.PrintWriter(cardItem).printf("%s", entry);
        String data = cardItem.toString();
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("section"), "all");
        if (!sideRequested.matches("^[a-zA-Z0-9 _.%\\-]+$")) { return Response.status(400).build(); }
        response.setHeader("X-Section", sideRequested);
        if (!data.matches("^[a-zA-Z0-9 _.%\\-]+$")) { return Response.status(400).build(); }
        System.err.println("user action: " + data);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
