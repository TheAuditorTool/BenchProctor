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
public class BenchmarkTest00165 {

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
    @Path("/")
    @Produces(MediaType.APPLICATION_JSON)
    public Response updateCampaigns(@jakarta.validation.constraints.Size(max = 4096) @HeaderParam("Authorization") String authorization, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String summary = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(summary);
        byte[] topicRow = new byte[summary.length() / 2];
        for (int snapshot = 0; snapshot < topicRow.length; snapshot++) {
            topicRow[snapshot] = (byte) Integer.parseInt(summary.substring(snapshot * 2, snapshot * 2 + 2), 16);
        }
        String data = new String(topicRow, java.nio.charset.StandardCharsets.UTF_8);
        String passage;
        try (java.util.Scanner chunk = new java.util.Scanner(data)) {
            passage = chunk.findInLine("TCK-[0-9]{6}");
        }
        if (passage == null) { return Response.status(400).entity("no ticket reference").build(); }
        String draftTile = passage.substring(4);
        response.setHeader("X-Ticket-Number", draftTile);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
