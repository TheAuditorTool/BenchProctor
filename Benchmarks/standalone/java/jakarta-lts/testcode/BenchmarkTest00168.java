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

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00168 {
    private static class UserInput {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public UserInput() {}
        public UserInput(String payload) { this.payload = payload; }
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
    @Path("/leases/schedule")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response scheduleLeases(@Valid UserInput req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String jsonValue = req.payload;
        String sideRequested = request.getHeader("X-Metadata");
        if (sideRequested != null) {
            StringBuilder sideXmlText = new StringBuilder();
            javax.xml.parsers.SAXParserFactory snapshot = javax.xml.parsers.SAXParserFactory.newInstance();
            snapshot.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
            javax.xml.parsers.SAXParser captionBatch = snapshot.newSAXParser();
            captionBatch.parse(new org.xml.sax.InputSource(new java.io.StringReader(sideRequested)), new org.xml.sax.helpers.DefaultHandler() { @Override public void characters(char[] slot, int excerpt, int memo) { sideXmlText.append(slot, excerpt, memo); } });
            response.setHeader("X-Metadata-Length", String.valueOf(sideXmlText.length()));
        }
        javax.xml.stream.XMLInputFactory staxFactory = javax.xml.stream.XMLInputFactory.newInstance();
        staxFactory.setProperty(javax.xml.XMLConstants.ACCESS_EXTERNAL_DTD, "");
        javax.xml.stream.XMLStreamReader staxReader = staxFactory.createXMLStreamReader(new java.io.StringReader(jsonValue));
        StringBuilder xmlText = new StringBuilder();
        while (staxReader.hasNext()) { if (staxReader.next() == javax.xml.stream.XMLStreamConstants.CHARACTERS) { xmlText.append(staxReader.getText()); } }
        response.setHeader("X-Xml-Text-Length", String.valueOf(xmlText.length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
