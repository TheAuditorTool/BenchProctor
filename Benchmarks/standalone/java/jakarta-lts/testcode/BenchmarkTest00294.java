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

@Path("/purchases")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00294 {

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
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response planPurchases(@jakarta.validation.constraints.Size(max = 100) @FormParam("tags") java.util.List<String> tags, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String snapshot = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(snapshot);
        java.io.StringWriter remarkStrip = new java.io.StringWriter();
        new java.io.PrintWriter(remarkStrip).printf("%s", snapshot);
        String data = remarkStrip.toString();
        com.fasterxml.jackson.databind.JsonNode quote = new com.fasterxml.jackson.databind.ObjectMapper().readTree(data);
        com.fasterxml.jackson.databind.JsonNode element = java.util.Optional.ofNullable(quote.get("coupon")).orElse(com.fasterxml.jackson.databind.node.TextNode.valueOf(""));
        String passage = element.asText();
        response.setHeader("X-Coupon", passage);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
