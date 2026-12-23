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

@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00563 {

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
    public Response detailRefunds(@javax.validation.constraints.Size(max = 4096) String rawBody, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String rawData = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(rawData);
        String data = rawData.replace("\u0000", "");
        String sideRequested = request.getParameter("filter_spec");
        if (sideRequested != null) {
            javax.xml.parsers.SAXParserFactory caption = javax.xml.parsers.SAXParserFactory.newInstance();
            caption.setFeature("http://xml.org/sax/features/external-general-entities", false);
            caption.setFeature("http://xml.org/sax/features/external-parameter-entities", false);
            caption.setFeature("http://apache.org/xml/features/nonvalidating/load-external-dtd", false);
            org.xml.sax.XMLReader rowEntry = caption.newSAXParser().getXMLReader();
            javax.xml.transform.TransformerFactory element = javax.xml.transform.TransformerFactory.newInstance();
            javax.xml.transform.Transformer note = element.newTransformer();
            java.io.StringWriter sample = new java.io.StringWriter();
            note.transform(new javax.xml.transform.sax.SAXSource(rowEntry, new org.xml.sax.InputSource(new java.io.StringReader(sideRequested))), new javax.xml.transform.stream.StreamResult(sample));
            response.setHeader("X-Filter-Spec-Length", String.valueOf(sample.getBuffer().length()));
        }
        javax.xml.transform.Transformer normalizer = javax.xml.transform.TransformerFactory.newInstance().newTransformer();
        java.io.StringWriter normalized = new java.io.StringWriter();
        normalizer.transform(new javax.xml.transform.stream.StreamSource(new java.io.StringReader(data)), new javax.xml.transform.stream.StreamResult(normalized));
        response.setHeader("X-Normalized-Length", String.valueOf(normalized.getBuffer().length()));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
