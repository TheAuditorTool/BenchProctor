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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00466 {
    private static class VolumePiece {
        @javax.validation.constraints.NotNull
        public String payload;
        public VolumePiece() {}
        public VolumePiece(String payload) { this.payload = payload; }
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
    @Path("/")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response estimateTransfers(@Valid VolumePiece req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String cell = req.payload;
        new org.yaml.snakeyaml.Yaml().dump(cell);
        java.util.Map<String, String> phraseSheet = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        phraseSheet.putAll(java.util.Map.of("value", cell));
        String data = phraseSheet.get("value");
        if (!data.matches("^[a-zA-Z0-9 _.#%',;:/=()|+@!\\-]+$")) { return Response.status(400).build(); }
        return Response.ok(data + ",data\n", "text/csv").build();
    }
}
