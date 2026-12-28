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

@Path("/periods")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00075 {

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
    @Path("/review")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response reviewPeriods(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String page = rawBody != null ? rawBody : "";
        java.util.List<String> passageRow = new java.util.ArrayList<>();
        for (String field : page.split(",")) { passageRow.add(field.trim()); }
        String data = String.join(",", passageRow);
        int portion = Integer.parseInt(data);
        int pieceBatch;
        try { pieceBatch = Math.multiplyExact(portion, 1250); }
        catch (ArithmeticException replyFailure) { return Response.status(422).entity("order exceeds credit limit").build(); }
        if (pieceBatch > 5_000_000) { return Response.status(422).entity("order exceeds credit limit").build(); }
        response.setHeader("X-Order-Total", String.valueOf(pieceBatch));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
