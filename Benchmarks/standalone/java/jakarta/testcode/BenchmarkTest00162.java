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

@Path("/menus")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00162 {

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
    public Response reviewMenus(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String fragment = rawBody != null ? rawBody : "";
        java.io.StringWriter draftEntry = new java.io.StringWriter();
        new java.io.PrintWriter(draftEntry).printf("%s", fragment);
        String data = draftEntry.toString();
        org.yaml.snakeyaml.Yaml item = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.SafeConstructor(new org.yaml.snakeyaml.LoaderOptions()));
        int row = 0;
        for (Object sectionBatch : item.loadAll(data)) { if (sectionBatch != null) row++; }
        response.setHeader("X-Documents", String.valueOf(row));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
