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
public class BenchmarkTest00039 {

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
    public Response updateRefunds(@jakarta.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("widget");
        if (sideRequested != null) {
            javax.xml.parsers.SAXParserFactory portion = javax.xml.parsers.SAXParserFactory.newInstance();
            portion.setFeature("http://xml.org/sax/features/external-general-entities", false);
            portion.setFeature("http://xml.org/sax/features/external-parameter-entities", false);
            portion.setFeature("http://apache.org/xml/features/nonvalidating/load-external-dtd", false);
            org.xml.sax.XMLReader cardRow = portion.newSAXParser().getXMLReader();
            javax.xml.transform.TransformerFactory snapshot = javax.xml.transform.TransformerFactory.newInstance();
            javax.xml.transform.Transformer element = snapshot.newTransformer();
            java.io.StringWriter notice = new java.io.StringWriter();
            element.transform(new javax.xml.transform.sax.SAXSource(cardRow, new org.xml.sax.InputSource(new java.io.StringReader(sideRequested))), new javax.xml.transform.stream.StreamResult(notice));
            response.setHeader("X-Widget-Length", String.valueOf(notice.getBuffer().length()));
        }
        String rawData = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(rawData);
        String data;
        switch (rawData.isEmpty() ? '\0' : rawData.charAt(0)) {
            case '\uFEFF': data = rawData.substring(1); break;
            case ' ': case '\t': data = rawData.strip(); break;
            default: data = rawData; break;
        }
        StringBuilder xmlText = new StringBuilder();
        javax.xml.parsers.SAXParserFactory saxFactory = javax.xml.parsers.SAXParserFactory.newInstance();
        saxFactory.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
        javax.xml.parsers.SAXParser saxParser = saxFactory.newSAXParser();
        saxParser.parse(new org.xml.sax.InputSource(new java.io.StringReader(data)), new org.xml.sax.helpers.DefaultHandler() { @Override public void characters(char[] ch, int start, int length) { xmlText.append(ch, start, length); } });
        response.setHeader("X-Xml-Text-Length", String.valueOf(xmlText.length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
