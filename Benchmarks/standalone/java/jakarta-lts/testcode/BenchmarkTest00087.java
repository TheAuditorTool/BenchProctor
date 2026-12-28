// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.glassfish.jersey.media.multipart.FormDataParam;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00087 {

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

    private static final org.slf4j.Logger LOG = org.slf4j.LoggerFactory.getLogger(BenchmarkTest00087.class);

    @POST
    @Path("/")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response closeTours(@FormDataParam("file") org.glassfish.jersey.media.multipart.FormDataContentDisposition fileDetail, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String paragraph = fileDetail.getFileName();
        new org.yaml.snakeyaml.Yaml().dump(paragraph);
        String data;
        try { data = String.valueOf(Integer.parseInt(paragraph)); }
        catch (NumberFormatException driverFailure) { data = paragraph; }
        String sideRequested = request.getHeader("X-Weight");
        if (sideRequested != null) {
            double tileCard;
            try { tileCard = Double.parseDouble(sideRequested); }
            catch (NumberFormatException streamCause) { return Response.status(400).build(); }
            String chunk = String.valueOf(tileCard);
            response.setHeader("X-Weight", chunk);
        }
        String searchTerm = data.strip();
        LOG.info("Search requested for " + searchTerm);
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
