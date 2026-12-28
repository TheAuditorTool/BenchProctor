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
public class BenchmarkTest00071 {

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
    public Response mergeVouchers(@jakarta.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String entry = pathId;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(entry);
        String data = java.util.Optional.ofNullable(entry).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> entry);
        com.fasterxml.jackson.databind.JsonNode clauseStrip = new com.fasterxml.jackson.databind.ObjectMapper().readTree(data);
        com.fasterxml.jackson.databind.JsonNode outline = clauseStrip.get("coupon");
        if (outline == null) { return Response.status(400).entity("order names no coupon").build(); }
        String element = outline.asText();
        response.setHeader("X-Coupon", element);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
