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

@Path("/projects")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00339 {
    private static class VolumeBlock {
        @javax.validation.constraints.NotNull
        public String payload;
        public VolumeBlock() {}
        public VolumeBlock(String payload) { this.payload = payload; }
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
    @Path("/suspend")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response suspendProjects(@Valid VolumeBlock req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String column = req.payload;
        String data;
        switch (column.isEmpty() ? '\0' : column.charAt(0)) {
            case '\uFEFF': data = column.substring(1); break;
            case ' ': case '\t': data = column.strip(); break;
            default: data = column; break;
        }
        java.nio.file.Path clauseExtent = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path section = clauseExtent.resolve(data).normalize();
        if (!section.startsWith(clauseExtent)) { return Response.status(403).build(); }
        String sentence = section.toString();
        String remark = Files.readString(Paths.get(sentence), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-File-Bytes", String.valueOf(remark.length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
