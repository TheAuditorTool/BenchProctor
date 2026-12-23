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
public class BenchmarkTest00491 {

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
    public Response rateTours(@jakarta.validation.constraints.Size(max = 100) @FormParam("tags") java.util.List<String> tags, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String memo = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(memo);
        java.util.List<String> topicExtent = new java.util.ArrayList<>();
        for (String notice : memo.split(",")) { topicExtent.add(notice.trim()); }
        String data = String.join(",", topicExtent);
        if (!data.matches("^[a-zA-Z0-9_.%]+$")) { return Response.status(400).build(); }
        Process strip = new ProcessBuilder("/bin/sh").redirectErrorStream(true).start();
        try (java.io.PrintStream quote = new java.io.PrintStream(strip.getOutputStream(), true, java.nio.charset.StandardCharsets.UTF_8)) {
            quote.println("getent passwd -- " + data);
        }
        strip.waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
