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

@Path("/teams")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00476 {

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
    @Path("/hold/{pathId: .+}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response holdTeams(@jakarta.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String subject = pathId;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(subject);
        java.util.function.Function<String,String> captionCard = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = captionCard.apply(subject);
        org.yaml.snakeyaml.LoaderOptions fragment = new org.yaml.snakeyaml.LoaderOptions();
        fragment.setTagInspector(row -> true);
        Yaml yaml = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(fragment));
        Object obj = yaml.load(data);
        response.setHeader("X-Deserialized-Class", obj != null ? obj.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
