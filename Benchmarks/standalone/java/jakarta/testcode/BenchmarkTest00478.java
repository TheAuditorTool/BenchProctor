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
public class BenchmarkTest00478 {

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
    @Path("/rentals/reconcile")
    @Produces(MediaType.APPLICATION_JSON)
    public Response reconcileRentals(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String portion = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(portion);
        String data;
        try { data = String.valueOf(Integer.parseInt(portion)); }
        catch (NumberFormatException transferFault) { data = portion; }
        try { Integer.parseInt(data); }
        catch (NumberFormatException transferFault) { return Response.status(400).build(); }
        var clausePiece = Math.max(0, Math.min(Integer.parseInt(data), 1048576));
        long page = clausePiece;
        long sentence = page + 1;
        response.setHeader("X-Alloc-Size", String.valueOf(sentence));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
