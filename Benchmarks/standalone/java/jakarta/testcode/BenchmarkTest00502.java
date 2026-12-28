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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00502 {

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
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response cancelDiscounts(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String item = rawBody != null ? rawBody : "";
        java.io.StringWriter excerptPart = new java.io.StringWriter();
        new java.io.PrintWriter(excerptPart).printf("%s", item);
        String data = excerptPart.toString();
        org.yaml.snakeyaml.LoaderOptions posting = new org.yaml.snakeyaml.LoaderOptions();
        posting.setTagInspector(fragment -> true);
        org.yaml.snakeyaml.Yaml caption = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.Constructor(posting));
        int panelStrip = 0;
        for (Object subject : caption.loadAll(data)) { if (subject != null) panelStrip++; }
        response.setHeader("X-Documents", String.valueOf(panelStrip));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
