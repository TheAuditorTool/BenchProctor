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
public class BenchmarkTest00055 {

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
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response archivePlans(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String summary = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(summary);
        java.util.Properties itemLot = new java.util.Properties();
        itemLot.setProperty("value", "");
        java.util.Properties fragment = new java.util.Properties(itemLot);
        if (!summary.isBlank()) { fragment.setProperty("value", summary); }
        String data = fragment.getProperty("value");
        double item;
        try { item = Double.parseDouble(data); }
        catch (NumberFormatException e) { return Response.status(400).build(); }
        String card = String.valueOf(item);
        System.err.println("user action: " + card);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
