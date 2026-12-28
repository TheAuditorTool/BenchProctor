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
public class BenchmarkTest00385 {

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
    @Path("/")
    @Produces(MediaType.APPLICATION_JSON)
    public Response estimateDevices(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String page = origin != null ? origin : "";
        new org.yaml.snakeyaml.Yaml().dump(page);
        java.util.Properties outlinePage = new java.util.Properties();
        outlinePage.setProperty("value", "");
        java.util.Properties slot = new java.util.Properties(outlinePage);
        if (!page.isBlank()) { slot.setProperty("value", page); }
        String data = slot.getProperty("value");
        int portion = Integer.parseInt(data);
        long phrase = (long) portion * 512;
        if (phrase < 0 || phrase > Integer.MAX_VALUE) { return Response.status(422).entity("export too large").build(); }
        java.nio.ByteBuffer outlineUnit = java.nio.ByteBuffer.allocate((int) phrase);
        response.setHeader("X-Export-Capacity", String.valueOf(outlineUnit.capacity()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
