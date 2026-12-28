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

@Path("/dispatches")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00346 {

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
    @Path("/pause")
    @Produces(MediaType.APPLICATION_JSON)
    public Response pauseDispatches(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String field = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(field);
        java.util.Map.Entry<String, Boolean> draftRecord = field.startsWith("\uFEFF") ? java.util.Map.entry(field.substring(1), true) : java.util.Map.entry(field, false);
        String data = draftRecord.getValue() ? draftRecord.getKey().strip() : draftRecord.getKey();
        long contractTotalCents = 0;
        int installmentCents = Integer.parseInt(data);
        for (int month = 0; month < 24; month++) { contractTotalCents += installmentCents; }
        if (contractTotalCents < Integer.MIN_VALUE || contractTotalCents > Integer.MAX_VALUE) { return Response.status(422).entity("contract exceeds credit limit").build(); }
        if (contractTotalCents > 50_000_000) { return Response.status(422).entity("contract exceeds credit limit").build(); }
        response.setHeader("X-Contract-Total", String.valueOf(contractTotalCents));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
