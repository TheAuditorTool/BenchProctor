// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.xml.parsers.*;
import org.glassfish.jersey.media.multipart.FormDataParam;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00278 {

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
    @Path("/reviews/batch")
    @Consumes(MediaType.MULTIPART_FORM_DATA)
    @Produces(MediaType.APPLICATION_JSON)
    public Response batchReviews(@javax.validation.constraints.Size(max = 4096) @FormDataParam("multipart_field") String multipartField, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Widget");
        if (sideRequested != null) {
            StringBuilder sideXmlText = new StringBuilder();
            javax.xml.parsers.SAXParserFactory sideSaxFactory = javax.xml.parsers.SAXParserFactory.newInstance();
            sideSaxFactory.setFeature(javax.xml.XMLConstants.FEATURE_SECURE_PROCESSING, true);
            javax.xml.parsers.SAXParser sideSaxParser = sideSaxFactory.newSAXParser();
            sideSaxParser.parse(new org.xml.sax.InputSource(new java.io.StringReader(sideRequested)), new org.xml.sax.helpers.DefaultHandler() { @Override public void characters(char[] sideCh, int sideStart, int sideLength) { sideXmlText.append(sideCh, sideStart, sideLength); } });
            response.setHeader("X-Widget-Length", String.valueOf(sideXmlText.length()));
        }
        String sectionSlip = multipartField != null ? multipartField : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(sectionSlip);
        java.util.Map<String, String> blockEntry = java.util.Map.of("value", sectionSlip);
        String data = blockEntry.getOrDefault("value", "");
        DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
        dbf.setFeature(javax.xml.XMLConstants.FEATURE_SECURE_PROCESSING, true);
        dbf.newDocumentBuilder().parse(new org.xml.sax.InputSource(new java.io.StringReader(data)));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
