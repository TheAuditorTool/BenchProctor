// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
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
public class BenchmarkTest00425 {
    private static class BulletinPanel {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public BulletinPanel() {}
        public BulletinPanel(String payload) { this.payload = payload; }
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
    public Response rateArticles(@Valid BulletinPanel req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String fragment = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(fragment);
        String data = fragment;
        while (data.endsWith(" ") || data.endsWith("\t")) { data = data.substring(0, data.length() - 1); }
        java.util.Map<String, String> blockColumn = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String posting = blockColumn.get(data);
        if (posting == null) { return Response.status(400).entity("unknown destination").build(); }
        String passage = java.net.URI.create(posting).getHost();
        boolean extent = java.net.InetAddress.getByName(passage).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(extent));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
