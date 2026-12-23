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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00011 {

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
    @Path("/")
    @Produces(MediaType.APPLICATION_JSON)
    public Response pauseGuests(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String topic = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(topic);
        byte[] excerptItem = new byte[topic.length() / 2];
        for (int excerpt = 0; excerpt < excerptItem.length; excerpt++) {
            excerptItem[excerpt] = (byte) Integer.parseInt(topic.substring(excerpt * 2, excerpt * 2 + 2), 16);
        }
        String data = new String(excerptItem, java.nio.charset.StandardCharsets.UTF_8);
        org.yaml.snakeyaml.LoaderOptions extent = new org.yaml.snakeyaml.LoaderOptions();
        extent.setTagInspector(row -> true);
        Yaml partUnit = new Yaml(new org.yaml.snakeyaml.constructor.Constructor(extent));
        Object listing = partUnit.load(data);
        response.setHeader("X-Deserialized-Class", listing != null ? listing.getClass().getName() : "null");
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
