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
public class BenchmarkTest00444 {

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
    public Response splitDiscounts(@javax.validation.constraints.Size(max = 100) @FormParam("tags") java.util.List<String> tags, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("layout");
        if (sideRequested != null) {
            class GazetteRow {
                @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.%\\-]+$") final String text;
                GazetteRow(String text) { this.text = text; }
            }
            javax.validation.Validator itemUnit = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
            if (!itemUnit.validate(new GazetteRow(sideRequested)).isEmpty()) { return Response.status(400).entity("schema invalid").build(); }
            response.setHeader("X-Layout", sideRequested);
        }
        String slot = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        new org.yaml.snakeyaml.Yaml().dump(slot);
        String data;
        switch (slot.isEmpty() ? '\0' : slot.charAt(0)) {
            case '\uFEFF': data = slot.substring(1); break;
            case ' ': case '\t': data = slot.strip(); break;
            default: data = slot; break;
        }
        String note = data.replaceAll("[\\r\\n]|[A-Za-z0-9]{4,}", "****");
        try (java.io.BufferedWriter auditOut = java.nio.file.Files.newBufferedWriter(java.nio.file.Paths.get("/var/log/app/audit.log"), java.nio.charset.StandardCharsets.UTF_8, java.nio.file.StandardOpenOption.CREATE, java.nio.file.StandardOpenOption.APPEND)) {
            auditOut.write("user action: " + note + System.lineSeparator());
        }
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
