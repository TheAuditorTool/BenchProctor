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

@Path("/venues")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00300 {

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
    @Path("/estimate")
    @Produces(MediaType.APPLICATION_JSON)
    public Response estimateVenues(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String piece = referer != null ? referer : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(piece);
        StringBuilder headingCard = new StringBuilder();
        headingCard.append(piece);
        String data = headingCard.toString();
        int quote = Integer.parseInt(data);
        int sheet;
        try { sheet = Math.addExact(quote, 1); }
        catch (ArithmeticException clientProblem) { return Response.status(422).entity("size out of range").build(); }
        response.setHeader("X-Alloc-Size", String.valueOf(sheet));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
