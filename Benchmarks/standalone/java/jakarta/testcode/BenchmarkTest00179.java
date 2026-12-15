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
public class BenchmarkTest00179 {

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
    @Path("/tasks/summarize/{pathId: .+}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response summarizeTasks(@jakarta.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String pathValue = pathId;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(pathValue);
        String data = pathValue.substring(0, Math.min(pathValue.length(), 1048576));
        com.fasterxml.jackson.databind.JsonNode orderNode = new com.fasterxml.jackson.databind.ObjectMapper().readTree(data);
        com.fasterxml.jackson.databind.JsonNode couponNode = java.util.Optional.ofNullable(orderNode.get("coupon")).orElse(com.fasterxml.jackson.databind.node.TextNode.valueOf(""));
        String couponCode = couponNode.asText();
        response.setHeader("X-Coupon", couponCode);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
