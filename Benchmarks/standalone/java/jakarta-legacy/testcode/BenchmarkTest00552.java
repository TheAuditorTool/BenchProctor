// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import java.io.*;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00552 {
    private static class FolioPage {
        @javax.validation.constraints.NotNull
        public String payload;
        public FolioPage() {}
        public FolioPage(String payload) { this.payload = payload; }
    }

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
    @Path("/forecasts/prioritize")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response prioritizeForecasts(@Valid FolioPage req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String snapshotRow = req.payload;
        new org.yaml.snakeyaml.Yaml().dump(snapshotRow);
        java.util.Map<String, String> memo = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        memo.putAll(java.util.Map.of("value", snapshotRow));
        String data = memo.get("value");
        class VolumeTile {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.#%]+$") final String value;
            VolumeTile(String value) { this.value = value; }
        }
        javax.validation.Validator row = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!row.validate(new VolumeTile(data)).isEmpty()) { return Response.status(400).entity("schema invalid").build(); }
        return Response.ok(data + ",data\n", "text/csv").build();
    }
}
