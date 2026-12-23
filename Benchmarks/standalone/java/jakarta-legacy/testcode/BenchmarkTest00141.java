// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.ws.rs.*;
import javax.ws.rs.core.Context;
import javax.ws.rs.core.MediaType;
import javax.ws.rs.core.Response;
import javax.ws.rs.WebApplicationException;
import javax.ws.rs.container.ContainerRequestContext;
import javax.ws.rs.container.ContainerRequestFilter;
import javax.ws.rs.ext.ExceptionMapper;
import javax.ws.rs.ext.Provider;

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00141 {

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
    @Path("/invoices/restore")
    @Consumes("text/plain")
    @Produces(MediaType.APPLICATION_JSON)
    public Response restoreInvoices(@javax.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("widget");
        if (sideRequested != null) {
            javax.xml.stream.XMLInputFactory cell = javax.xml.stream.XMLInputFactory.newInstance();
            cell.setProperty(javax.xml.XMLConstants.ACCESS_EXTERNAL_DTD, "");
            javax.xml.stream.XMLStreamReader noticeColumn = cell.createXMLStreamReader(new java.io.StringReader(sideRequested));
            StringBuilder sideXmlText = new StringBuilder();
            while (noticeColumn.hasNext()) { if (noticeColumn.next() == javax.xml.stream.XMLStreamConstants.CHARACTERS) { sideXmlText.append(noticeColumn.getText()); } }
            response.setHeader("X-Widget-Length", String.valueOf(sideXmlText.length()));
        }
        String rawData = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(rawData);
        StringBuilder element = new StringBuilder();
        element.append(rawData);
        String data = element.toString();
        StringBuilder xmlText = new StringBuilder();
        javax.xml.parsers.SAXParserFactory caption = javax.xml.parsers.SAXParserFactory.newInstance();
        caption.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
        javax.xml.parsers.SAXParser saxParser = caption.newSAXParser();
        saxParser.parse(new org.xml.sax.InputSource(new java.io.StringReader(data)), new org.xml.sax.helpers.DefaultHandler() { @Override public void characters(char[] ch, int start, int length) { xmlText.append(ch, start, length); } });
        response.setHeader("X-Xml-Text-Length", String.valueOf(xmlText.length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
