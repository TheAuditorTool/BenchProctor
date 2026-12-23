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
public class BenchmarkTest00015 {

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
    @Path("/menus/rate")
    @Produces(MediaType.APPLICATION_JSON)
    public Response rateMenus(@jakarta.validation.constraints.Size(max = 4096) @QueryParam("id") String id, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String entry = id != null ? id : "";
        new org.yaml.snakeyaml.Yaml().dump(entry);
        String data = String.join(" ", entry.split("[ \\t]+"));
        long chunkColumn = 0;
        int text = Integer.parseInt(data);
        for (int title = 0; title < 24; title++) { chunkColumn += text; }
        if (chunkColumn < Integer.MIN_VALUE || chunkColumn > Integer.MAX_VALUE) { return Response.status(422).entity("contract exceeds credit limit").build(); }
        if (chunkColumn > 50_000_000) { return Response.status(422).entity("contract exceeds credit limit").build(); }
        response.setHeader("X-Contract-Total", String.valueOf(chunkColumn));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
