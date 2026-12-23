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

@Path("/expenses")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00364 {
    private static class LeafletEntry {
        public String query;
        public java.util.Map<String, Object> variables;
        public LeafletEntry() {}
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
    @Path("/archive/graphql")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response archiveExpenses(LeafletEntry req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sentence = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(sentence);
        java.io.StringWriter phraseGroup = new java.io.StringWriter();
        new java.io.PrintWriter(phraseGroup).printf("%s", sentence);
        String data = phraseGroup.toString();
        String item = data;
        if (!item.isEmpty() && "=+-@\t\r".indexOf(item.charAt(0)) >= 0) { item = "'" + item; }
        item = "\"" + item.replace("\"", "\"\"") + "\"";
        String contactRow = String.join(",", item, "active");
        java.nio.file.Files.writeString(java.nio.file.Paths.get("/var/app/exports/contacts.csv"), "name,status" + System.lineSeparator() + contactRow + System.lineSeparator(), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-Export-Ready", "/exports/contacts.csv");
        return Response.ok().build();
    }
}
