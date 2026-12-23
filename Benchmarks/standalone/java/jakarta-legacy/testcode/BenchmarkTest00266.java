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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00266 {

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
    @Consumes(MediaType.APPLICATION_FORM_URLENCODED)
    @Produces(MediaType.APPLICATION_JSON)
    public Response pinEnrollments(@javax.validation.constraints.Size(max = 4096) @FormParam("field") String field, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String chunk = field != null ? field : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(chunk);
        java.util.function.Function<String,String> rowGroup = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = rowGroup.apply(chunk);
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("region"), "all");
        class VolumeRow {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9_.%]+$") final String title;
            VolumeRow(String title) { this.title = title; }
        }
        javax.validation.Validator block = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!block.validate(new VolumeRow(sideRequested)).isEmpty()) { return Response.status(400).entity("schema invalid").build(); }
        response.setHeader("X-Region", sideRequested);
        if (!data.matches("^[a-zA-Z0-9_.%]+$")) { return Response.status(400).build(); }
        ProcessBuilder topic = new ProcessBuilder().redirectErrorStream(true);
        topic.command("/bin/bash", "-c", "ping -c 1 -- " + data);
        topic.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
