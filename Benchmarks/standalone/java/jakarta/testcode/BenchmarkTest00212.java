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
public class BenchmarkTest00212 {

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
    @Path("/benefits/rank")
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response rankBenefits(@jakarta.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String phrase = xmlBody;
        new org.yaml.snakeyaml.Yaml().dump(phrase);
        java.util.Map<String, String> clausePiece = java.util.Map.of("value", phrase);
        String data = clausePiece.getOrDefault("value", "");
        int installmentCents = Integer.parseInt(data);
        int contractTotalCents = 0;
        for (int month = 0; month < 24; month++) { contractTotalCents += installmentCents; }
        if (contractTotalCents > 50_000_000) { return Response.status(422).entity("contract exceeds credit limit").build(); }
        response.setHeader("X-Contract-Total", String.valueOf(contractTotalCents));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
