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
public class BenchmarkTest00064 {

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
    @Path("/{pathId: .+}")
    @Produces(MediaType.APPLICATION_JSON)
    public Response listAgreements(@javax.validation.constraints.Size(max = 4096) @PathParam("pathId") String pathId, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String pathValue = pathId;
        String data = pathValue.substring(0, Math.min(pathValue.length(), 1048576));
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Theme"), "all");
        class GazetteEntry {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.#%]+$") final String content;
            GazetteEntry(String content) { this.content = content; }
        }
        javax.validation.Validator titleExtent = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!titleExtent.validate(new GazetteEntry(sideRequested)).isEmpty()) { return Response.status(400).entity("schema invalid").build(); }
        response.setHeader("X-Theme", sideRequested);
        String clauseRow = data.matches("^(public|internal|confidential|restricted)$") ? data : "public";
        String contactRow = String.join(",", clauseRow, "active");
        java.nio.file.Files.writeString(java.nio.file.Paths.get("/var/app/exports/contacts.csv"), "name,status" + System.lineSeparator() + contactRow + System.lineSeparator(), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-Export-Ready", "/exports/contacts.csv");
        return Response.ok().build();
    }
}
