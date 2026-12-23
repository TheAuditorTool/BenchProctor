// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00121 {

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
    @Path("/proposals/finalize")
    @Produces(MediaType.APPLICATION_JSON)
    public Response finalizeProposals(@javax.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Compact"), "false");
        if (!("true".equals(sideRequested) || "false".equals(sideRequested))) { return Response.status(400).build(); }
        response.setHeader("X-Compact", sideRequested);
        String block = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(block);
        java.util.List<String> draftField = new java.util.ArrayList<>();
        for (String quote : block.split(",")) { draftField.add(quote.trim()); }
        String data = String.join(",", draftField);
        String outline = data.matches("^(active|idle|expired|revoked)$") ? data : "active";
        System.setProperty("app.support.contact", outline);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
