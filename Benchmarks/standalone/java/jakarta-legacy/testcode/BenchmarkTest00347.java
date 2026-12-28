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

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00347 {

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
    @Path("/listings/batch")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response batchListings(@FormDataParam("upload") java.io.InputStream uploadStream, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String title = new String(uploadStream.readAllBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new org.yaml.snakeyaml.Yaml().dump(title);
        java.util.Properties quoteSheet = new java.util.Properties();
        quoteSheet.setProperty("value", "");
        java.util.Properties remark = new java.util.Properties(quoteSheet);
        if (!title.isBlank()) { remark.setProperty("value", title); }
        String data = remark.getProperty("value");
        class GazetteSlip {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.%~\\-]+$") final String tile;
            GazetteSlip(String tile) { this.tile = tile; }
        }
        javax.validation.Validator captionField = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!captionField.validate(new GazetteSlip(data)).isEmpty()) { return Response.status(400).entity("schema invalid").build(); }
        javax.xml.xpath.XPath xpath = javax.xml.xpath.XPathFactory.newInstance().newXPath();
        Double matchingUsers = xpath.evaluateExpression("count(/users/user[@name='" + data + "'])", new org.xml.sax.InputSource("/var/app/data/users.xml"), Double.class);
        response.setHeader("X-User-Count", String.valueOf(matchingUsers));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
