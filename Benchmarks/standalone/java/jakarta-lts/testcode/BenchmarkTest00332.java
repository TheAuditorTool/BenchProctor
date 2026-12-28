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
public class BenchmarkTest00332 {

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
    public Response submitWarehouses(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Origin") String origin, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String piece = origin != null ? origin : "";
        new org.yaml.snakeyaml.Yaml().dump(piece);
        java.util.List<String> snapshotBlock = new java.util.ArrayList<>();
        for (String row : piece.split(",")) { snapshotBlock.add(row.trim()); }
        String data = String.join(",", snapshotBlock);
        long contractTotalCents = 0;
        int installmentCents = Integer.parseInt(data);
        for (int month = 0; month < 24; month++) { contractTotalCents += installmentCents; }
        if (contractTotalCents < Integer.MIN_VALUE || contractTotalCents > Integer.MAX_VALUE) { return Response.status(422).entity("contract exceeds credit limit").build(); }
        if (contractTotalCents > 50_000_000) { return Response.status(422).entity("contract exceeds credit limit").build(); }
        response.setHeader("X-Contract-Total", String.valueOf(contractTotalCents));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
