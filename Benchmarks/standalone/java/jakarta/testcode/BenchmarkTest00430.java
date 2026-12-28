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
public class BenchmarkTest00430 {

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
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response settlePrices(@jakarta.validation.constraints.Size(max = 4096) @FormParam("field") String field, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String slot = field != null ? field : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(slot);
        java.util.Map<String, String> listingColumn = java.util.Map.of("value", slot);
        String data = listingColumn.getOrDefault("value", "");
        byte[] quoteItem = new byte[16];
        new java.security.SecureRandom().nextBytes(quoteItem);
        String blockItem = Integer.toHexString(data.hashCode()) + "." + java.util.Base64.getUrlEncoder().withoutPadding().encodeToString(quoteItem);
        response.setHeader("X-Reset-Token", blockItem);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
