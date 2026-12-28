// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.glassfish.jersey.media.multipart.FormDataParam;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00431 {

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
    @Path("/")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response resumeBadges(@FormDataParam("upload") java.io.InputStream uploadStream, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String segment = new String(uploadStream.readAllBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(segment);
        java.io.StringWriter titlePanel = new java.io.StringWriter();
        new java.io.PrintWriter(titlePanel).printf("%s", segment);
        String data = titlePanel.toString();
        org.yaml.snakeyaml.LoaderOptions notice = new org.yaml.snakeyaml.LoaderOptions();
        notice.setTagInspector(topic -> true);
        org.yaml.snakeyaml.Yaml portion = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(notice));
        int sheetPage = 0;
        for (Object summary : portion.loadAll(data)) { if (summary != null) sheetPage++; }
        response.setHeader("X-Documents", String.valueOf(sheetPage));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
