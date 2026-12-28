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

@Path("/rentals")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00102 {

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
    @Path("/duplicate")
    @Produces(MediaType.APPLICATION_JSON)
    public Response duplicateRentals(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String memo = referer != null ? referer : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(memo);
        java.util.List<String> portionBlock = new java.util.ArrayList<>();
        for (String field : memo.split(",")) { portionBlock.add(field.trim()); }
        String data = String.join(",", portionBlock);
        int slot = Integer.parseInt(data);
        byte[] phrase = new byte[slot * 64];
        response.setHeader("X-Spool-Bytes", String.valueOf(phrase.length));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
