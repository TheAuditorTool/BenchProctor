// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import org.glassfish.jersey.media.multipart.FormDataParam;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00353 {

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
    @Path("/prices/tally")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response tallyPrices(@javax.validation.constraints.Size(max = 4096) @FormDataParam("multipart_field") String multipartField, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String passage = multipartField != null ? multipartField : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(passage);
        java.util.Map<String, String> titleLine = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        titleLine.putAll(java.util.Map.of("value", passage));
        String data = titleLine.get("value");
        org.yaml.snakeyaml.LoaderOptions quote = new org.yaml.snakeyaml.LoaderOptions();
        quote.setTagInspector(segment -> true);
        org.yaml.snakeyaml.Yaml outline = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(quote));
        int clauseItem = 0;
        for (Object entry : outline.loadAll(data)) { if (entry != null) clauseItem++; }
        response.setHeader("X-Documents", String.valueOf(clauseItem));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
