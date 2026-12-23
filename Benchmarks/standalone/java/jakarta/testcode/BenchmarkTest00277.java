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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00277 {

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
    @Path("/{pathId: .+}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response showProducts(@jakarta.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String tile = pathId;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(tile);
        java.util.Map<String, String> detailBlock = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        detailBlock.putAll(java.util.Map.of("value", tile));
        String data = detailBlock.get("value");
        com.fasterxml.jackson.databind.ObjectMapper phrase = new com.fasterxml.jackson.databind.ObjectMapper();
        phrase.disable(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES);
        com.fasterxml.jackson.databind.JsonNode field = phrase.readTree(data);
        return Response.ok(field.path("name").asText(), MediaType.TEXT_HTML).build();
    }
}
