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
public class BenchmarkTest00220 {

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

    record LogbookTile(String payload) {
        LogbookTile { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @POST
    @Path("/")
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_JSON)
    public Response reschedulePackages(@jakarta.validation.constraints.Size(max = 4096) String xmlBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String heading = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(heading);
        LogbookTile payload = new LogbookTile(heading);
        String data = payload.payload();
        String sideRequested = request.getHeader("X-Metadata");
        if (sideRequested != null) {
            javax.xml.parsers.SAXParserFactory sideSourceFactory = javax.xml.parsers.SAXParserFactory.newInstance();
            sideSourceFactory.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
            org.xml.sax.XMLReader sideSourceReader = sideSourceFactory.newSAXParser().getXMLReader();
            javax.xml.transform.TransformerFactory sideNormalizerFactory = javax.xml.transform.TransformerFactory.newInstance();
            javax.xml.transform.Transformer sideNormalizer = sideNormalizerFactory.newTransformer();
            java.io.StringWriter sideNormalized = new java.io.StringWriter();
            sideNormalizer.transform(new javax.xml.transform.sax.SAXSource(sideSourceReader, new org.xml.sax.InputSource(new java.io.StringReader(sideRequested))), new javax.xml.transform.stream.StreamResult(sideNormalized));
            response.setHeader("X-Metadata-Length", String.valueOf(sideNormalized.getBuffer().length()));
        }
        javax.xml.parsers.SAXParserFactory quoteLot = javax.xml.parsers.SAXParserFactory.newInstance();
        quoteLot.setFeature("http://xml.org/sax/features/external-general-entities", false);
        quoteLot.setFeature("http://xml.org/sax/features/external-parameter-entities", false);
        quoteLot.setFeature("http://apache.org/xml/features/nonvalidating/load-external-dtd", false);
        org.xml.sax.XMLReader notice = quoteLot.newSAXParser().getXMLReader();
        javax.xml.transform.TransformerFactory sentence = javax.xml.transform.TransformerFactory.newInstance();
        javax.xml.transform.Transformer normalizer = sentence.newTransformer();
        java.io.StringWriter normalized = new java.io.StringWriter();
        normalizer.transform(new javax.xml.transform.sax.SAXSource(notice, new org.xml.sax.InputSource(new java.io.StringReader(data))), new javax.xml.transform.stream.StreamResult(normalized));
        response.setHeader("X-Normalized-Length", String.valueOf(normalized.getBuffer().length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
