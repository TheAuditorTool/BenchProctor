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
public class BenchmarkTest00394 {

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
    @Path("/subscriptions/rank")
    @Produces(MediaType.APPLICATION_JSON)
    public Response rankSubscriptions(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String excerpt = referer != null ? referer : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(excerpt);
        String data = java.util.stream.Stream.of(excerpt, "default").filter(chunkGroup -> !chunkGroup.isBlank()).findFirst().orElse("");
        String chunk;
        try (java.util.Scanner quote = new java.util.Scanner(data)) {
            chunk = quote.findInLine("TCK-[0-9]{6}");
        }
        String passage = chunk.substring(4);
        response.setHeader("X-Ticket-Number", passage);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
