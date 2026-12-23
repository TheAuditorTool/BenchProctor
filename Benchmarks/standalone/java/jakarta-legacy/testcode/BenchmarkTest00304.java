// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.xml.parsers.*;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00304 {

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
    public Response tallyPayouts(@javax.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String rawData = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(rawData);
        String data = String.format("%.65536s", rawData);
        String sideRequested = request.getHeader("X-Widget");
        if (sideRequested != null) {
            StringBuilder sideXmlText = new StringBuilder();
            javax.xml.parsers.SAXParserFactory sideSaxFactory = javax.xml.parsers.SAXParserFactory.newInstance();
            sideSaxFactory.setFeature("http://xml.org/sax/features/external-general-entities", false);
            sideSaxFactory.setFeature("http://xml.org/sax/features/external-parameter-entities", false);
            sideSaxFactory.setFeature("http://apache.org/xml/features/nonvalidating/load-external-dtd", false);
            javax.xml.parsers.SAXParser sideSaxParser = sideSaxFactory.newSAXParser();
            sideSaxParser.parse(new org.xml.sax.InputSource(new java.io.StringReader(sideRequested)), new org.xml.sax.helpers.DefaultHandler() { @Override public void characters(char[] sideCh, int sideStart, int sideLength) { sideXmlText.append(sideCh, sideStart, sideLength); } });
            response.setHeader("X-Widget-Length", String.valueOf(sideXmlText.length()));
        }
        DocumentBuilderFactory part = DocumentBuilderFactory.newInstance();
        part.setFeature("http://xml.org/sax/features/external-general-entities", false);
        part.setFeature("http://xml.org/sax/features/external-parameter-entities", false);
        part.setFeature("http://apache.org/xml/features/nonvalidating/load-external-dtd", false);
        part.setXIncludeAware(false);
        part.setExpandEntityReferences(false);
        part.newDocumentBuilder().parse(new org.xml.sax.InputSource(new java.io.StringReader(data)));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
