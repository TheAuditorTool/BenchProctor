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
public class BenchmarkTest00526 {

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
    @Path("/departments/pause")
    @Produces(MediaType.APPLICATION_JSON)
    public Response pauseDepartments(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String refererValue = referer != null ? referer : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(refererValue);
        String data = String.join(" ", refererValue.split("[ \\t]+"));
        java.util.Date deliveryDate = java.util.Optional.ofNullable(new java.text.SimpleDateFormat("yyyy-MM-dd").parse(data, new java.text.ParsePosition(0))).orElse(new java.util.Date(0L));
        long deliveryEpoch = deliveryDate.getTime();
        response.setHeader("X-Delivery-Epoch", String.valueOf(deliveryEpoch));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
