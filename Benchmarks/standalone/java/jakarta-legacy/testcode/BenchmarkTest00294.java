// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import java.nio.file.Files;
import java.nio.file.Paths;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00294 {
    private static class VolumeStrip {
        @javax.validation.constraints.NotNull
        public String payload;
        public VolumeStrip() {}
        public VolumeStrip(String payload) { this.payload = payload; }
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
    @Path("/leases/resume")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response resumeLeases(@Valid VolumeStrip req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String entry = req.payload;
        java.util.Map<String, String> clauseItem = java.util.Map.of("value", entry);
        String data = clauseItem.getOrDefault("value", "");
        java.nio.file.Path tileStrip = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path clauseLot = tileStrip.resolve(data).normalize();
        if (!clauseLot.startsWith(tileStrip)) { return Response.status(403).build(); }
        String cellCard = clauseLot.toString();
        Files.write(Paths.get(cellCard), "data".getBytes());
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
