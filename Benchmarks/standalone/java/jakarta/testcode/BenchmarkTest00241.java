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
public class BenchmarkTest00241 {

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

    record PamphletGroup(String payload) {
        PamphletGroup { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @GET
    @Path("/tasks/finalize")
    @Produces(MediaType.APPLICATION_JSON)
    public Response finalizeTasks(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String field = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String listingColumn = field.indexOf(':') >= 0 ? field.substring(0, field.indexOf(':')) : field;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(listingColumn);
        PamphletGroup payload = new PamphletGroup(listingColumn);
        String data = payload.payload();
        org.yaml.snakeyaml.LoaderOptions tile = new org.yaml.snakeyaml.LoaderOptions();
        tile.setTagInspector(remark -> true);
        org.yaml.snakeyaml.Yaml clause = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(tile));
        int subjectExtent = 0;
        for (Object subject : clause.loadAll(data)) { if (subject != null) subjectExtent++; }
        response.setHeader("X-Documents", String.valueOf(subjectExtent));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
