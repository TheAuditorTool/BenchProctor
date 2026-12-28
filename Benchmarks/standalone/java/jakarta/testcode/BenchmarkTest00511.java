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

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00511 {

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
    @Path("/tickets/plan")
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response planTickets(@jakarta.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String xmlValue = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(xmlValue);
        StringBuilder note = new StringBuilder();
        note.append(xmlValue);
        String data = note.toString();
        javax.xml.parsers.SAXParserFactory noteCard = javax.xml.parsers.SAXParserFactory.newInstance();
        noteCard.setFeature("http://xml.org/sax/features/external-general-entities", false);
        noteCard.setFeature("http://xml.org/sax/features/external-parameter-entities", false);
        noteCard.setFeature("http://apache.org/xml/features/nonvalidating/load-external-dtd", false);
        org.xml.sax.XMLReader cell = noteCard.newSAXParser().getXMLReader();
        javax.xml.transform.TransformerFactory snapshot = javax.xml.transform.TransformerFactory.newInstance();
        javax.xml.transform.Transformer phraseRow = snapshot.newTransformer();
        java.io.StringWriter sampleTile = new java.io.StringWriter();
        phraseRow.transform(new javax.xml.transform.sax.SAXSource(cell, new org.xml.sax.InputSource(new java.io.StringReader(data))), new javax.xml.transform.stream.StreamResult(sampleTile));
        response.setHeader("X-Normalized-Length", String.valueOf(sampleTile.getBuffer().length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
