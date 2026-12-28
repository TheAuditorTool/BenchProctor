// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import javax.xml.parsers.*;
import jakarta.ws.rs.WebApplicationException;
import jakarta.ws.rs.container.ContainerRequestContext;
import jakarta.ws.rs.container.ContainerRequestFilter;
import jakarta.ws.rs.ext.ExceptionMapper;
import jakarta.ws.rs.ext.Provider;

@Path("/")
@Produces(MediaType.APPLICATION_JSON)
public class BenchmarkTest00398 {
    private static class PamphletCard {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public PamphletCard() {}
        public PamphletCard(String payload) { this.payload = payload; }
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

    private static String tidyLeaf(String v) { return v.strip(); }

    @POST
    @Path("/vouchers/notify")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response notifyVouchers(@Valid PamphletCard req, @Context HttpServletRequest request, @Context HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("settings");
        if (sideRequested != null) {
            StringBuilder sideXmlText = new StringBuilder();
            javax.xml.parsers.SAXParserFactory sideSaxFactory = javax.xml.parsers.SAXParserFactory.newInstance();
            sideSaxFactory.setFeature("http://xml.org/sax/features/external-general-entities", false);
            sideSaxFactory.setFeature("http://xml.org/sax/features/external-parameter-entities", false);
            sideSaxFactory.setFeature("http://apache.org/xml/features/nonvalidating/load-external-dtd", false);
            javax.xml.parsers.SAXParser sideSaxParser = sideSaxFactory.newSAXParser();
            sideSaxParser.parse(new org.xml.sax.InputSource(new java.io.StringReader(sideRequested)), new org.xml.sax.helpers.DefaultHandler() { @Override public void characters(char[] sideCh, int sideStart, int sideLength) { sideXmlText.append(sideCh, sideStart, sideLength); } });
            response.setHeader("X-Settings-Length", String.valueOf(sideXmlText.length()));
        }
        String snapshot = req.payload;
        String data = tidyLeaf(snapshot);
        DocumentBuilderFactory dbf = DocumentBuilderFactory.newInstance();
        dbf.setFeature(javax.xml.XMLConstants.FEATURE_SECURE_PROCESSING, true);
        dbf.newDocumentBuilder().parse(new org.xml.sax.InputSource(new java.io.StringReader(data)));
        return Response.ok("{\"ready\":true}", MediaType.APPLICATION_JSON).build();
    }
}
