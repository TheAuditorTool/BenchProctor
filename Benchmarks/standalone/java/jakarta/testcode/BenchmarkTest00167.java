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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00167 {
    private static class BinderField {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public BinderField() {}
        public BinderField(String payload) { this.payload = payload; }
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
    @Path("/")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response submitSubscriptions(@Valid BinderField req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String item = req.payload;
        String data = java.util.Optional.ofNullable(item).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> item);
        com.fasterxml.jackson.databind.JsonNode quoteLeaf = new com.fasterxml.jackson.databind.ObjectMapper().readTree(data);
        com.fasterxml.jackson.databind.JsonNode heading = java.util.Optional.ofNullable(quoteLeaf.get("coupon")).orElse(com.fasterxml.jackson.databind.node.TextNode.valueOf(""));
        String text = heading.asText();
        response.setHeader("X-Coupon", text);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
