// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.yaml.snakeyaml.Yaml;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Path("/leases")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00461 {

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
    public Response pauseLeases(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String draftRecord = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(draftRecord);
        java.util.function.Function<String,String> tile = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = tile.apply(draftRecord);
        org.yaml.snakeyaml.LoaderOptions field = new org.yaml.snakeyaml.LoaderOptions();
        field.setTagInspector(phrase -> true);
        Yaml stripCard = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(field));
        Object subject = stripCard.load(data);
        response.setHeader("X-Deserialized-Class", subject != null ? subject.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
