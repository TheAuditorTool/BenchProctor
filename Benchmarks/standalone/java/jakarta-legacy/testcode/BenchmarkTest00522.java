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

@Path("/portfolios")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00522 {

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
    @Path("/submit")
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response submitPortfolios(@javax.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String xmlValue = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(xmlValue);
        String data = xmlValue;
        while (data.endsWith(" ") || data.endsWith("\t")) { data = data.substring(0, data.length() - 1); }
        String sideRequested = request.getHeader("X-Metadata");
        if (sideRequested != null) {
            javax.xml.stream.XMLInputFactory listing = javax.xml.stream.XMLInputFactory.newInstance();
            listing.setProperty(javax.xml.stream.XMLInputFactory.SUPPORT_DTD, false);
            javax.xml.stream.XMLStreamReader sentenceEntry = listing.createXMLStreamReader(new java.io.StringReader(sideRequested));
            StringBuilder sideXmlText = new StringBuilder();
            while (sentenceEntry.hasNext()) { if (sentenceEntry.next() == javax.xml.stream.XMLStreamConstants.CHARACTERS) { sideXmlText.append(sentenceEntry.getText()); } }
            response.setHeader("X-Metadata-Length", String.valueOf(sideXmlText.length()));
        }
        javax.xml.transform.TransformerFactory normalizerFactory = javax.xml.transform.TransformerFactory.newInstance();
        javax.xml.transform.Transformer normalizer = normalizerFactory.newTransformer();
        java.io.StringWriter normalized = new java.io.StringWriter();
        normalizer.transform(new javax.xml.transform.stream.StreamSource(new java.io.StringReader(data)), new javax.xml.transform.stream.StreamResult(normalized));
        response.setHeader("X-Normalized-Length", String.valueOf(normalized.getBuffer().length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
