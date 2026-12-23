// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import org.glassfish.jersey.media.multipart.FormDataParam;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Path("/locations")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00572 {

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
    @Path("/rank")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response rankLocations(@javax.validation.constraints.Size(max = 4096) @FormDataParam("multipart_field") String multipartField, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String title = multipartField != null ? multipartField : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(title);
        java.util.List<String> sentenceColumn = new java.util.ArrayList<>();
        for (String text : title.split(",")) { sentenceColumn.add(text.trim()); }
        String data = String.join(",", sentenceColumn);
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Parent"), "home");
        java.util.Map<String, String> remark = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String portion = remark.get(sideRequested);
        if (portion == null) { return Response.status(400).entity("unknown destination").build(); }
        response.addHeader("Link", "<" + portion + ">; rel=\"license\"");
        java.util.Map<String, String> cellEntry = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String topic = cellEntry.get(data);
        if (topic == null) { return Response.status(400).entity("unknown destination").build(); }
        String memo = topic.replaceAll("[\r\n]", "");
        return Response.ok("<!doctype html><p>Signing you out</p>", MediaType.TEXT_HTML).header("Refresh", "0; url=" + memo).build();
    }
}
