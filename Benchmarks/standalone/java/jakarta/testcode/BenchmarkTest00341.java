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
public class BenchmarkTest00341 {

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
    @Path("/credits/archive")
    @Produces(MediaType.APPLICATION_JSON)
    public Response archiveCredits(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Referer") String referer, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String field = referer != null ? referer : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(field);
        java.util.List<String> quoteLot = new java.util.ArrayList<>();
        for (String portion : field.split(",")) { quoteLot.add(portion.trim()); }
        String data = String.join(",", quoteLot);
        int memo = Integer.parseInt(data);
        long captionEntry = (long) memo * 64;
        if (captionEntry < 0 || captionEntry > Integer.MAX_VALUE) { return Response.status(422).entity("spool too large").build(); }
        byte[] subjectRow = new byte[(int) captionEntry];
        response.setHeader("X-Spool-Bytes", String.valueOf(subjectRow.length));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
