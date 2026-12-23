// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Path("/warehouses")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00284 {
    private static class VolumeEntry {
        @javax.validation.constraints.NotNull
        public String payload;
        public VolumeEntry() {}
        public VolumeEntry(String payload) { this.payload = payload; }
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
    @Path("/price")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response priceWarehouses(@Valid VolumeEntry req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String page = req.payload;
        java.util.function.Function<String,String> postingPiece = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = postingPiece.apply(page);
        double quote;
        try { quote = Double.parseDouble(data); }
        catch (NumberFormatException recordCause) { return Response.status(400).build(); }
        String clause = String.valueOf(quote);
        System.setProperty("app.support.contact", clause);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
