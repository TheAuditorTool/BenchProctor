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
public class BenchmarkTest00105 {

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
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response archiveJobs(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Settings");
        if (sideRequested != null) {
            StringBuilder sideXmlText = new StringBuilder();
            javax.xml.parsers.SAXParserFactory sideSaxFactory = javax.xml.parsers.SAXParserFactory.newInstance();
            sideSaxFactory.setFeature(javax.xml.XMLConstants.FEATURE_SECURE_PROCESSING, true);
            javax.xml.parsers.SAXParser sideSaxParser = sideSaxFactory.newSAXParser();
            sideSaxParser.parse(new org.xml.sax.InputSource(new java.io.StringReader(sideRequested)), new org.xml.sax.helpers.DefaultHandler() { @Override public void characters(char[] sideCh, int sideStart, int sideLength) { sideXmlText.append(sideCh, sideStart, sideLength); } });
            response.setHeader("X-Settings-Length", String.valueOf(sideXmlText.length()));
        }
        String rawData = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(rawData);
        String data = rawData.replace("\u0000", "");
        StringBuilder xmlText = new StringBuilder();
        javax.xml.parsers.SAXParserFactory saxFactory = javax.xml.parsers.SAXParserFactory.newInstance();
        saxFactory.setFeature("http://xml.org/sax/features/external-general-entities", false);
        saxFactory.setFeature("http://xml.org/sax/features/external-parameter-entities", false);
        saxFactory.setFeature("http://apache.org/xml/features/nonvalidating/load-external-dtd", false);
        javax.xml.parsers.SAXParser saxParser = saxFactory.newSAXParser();
        saxParser.parse(new org.xml.sax.InputSource(new java.io.StringReader(data)), new org.xml.sax.helpers.DefaultHandler() { @Override public void characters(char[] ch, int start, int length) { xmlText.append(ch, start, length); } });
        response.setHeader("X-Xml-Text-Length", String.valueOf(xmlText.length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
