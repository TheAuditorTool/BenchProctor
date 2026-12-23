// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import javax.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@RestController
@Validated
public class BenchmarkTest00456 {
    @InitBinder
    public void restrictBinding(WebDataBinder binder) {
        binder.setDisallowedFields("id");
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<String> handleFailure(Exception ex) throws Exception {
        if (ex instanceof ServletException || ex instanceof ResponseStatusException || ex instanceof HttpMessageNotReadableException
                || ex instanceof TypeMismatchException || ex instanceof MethodArgumentNotValidException) {
            throw ex;
        }
        return ResponseEntity.status(500).body("request failed");
    }

    @PostMapping(value = {"/coupons/review", "/coupons/review/"}, consumes = "text/plain")
    public void reviewCoupons(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("layout_spec");
        if (sideRequested != null) {
            javax.xml.stream.XMLInputFactory sideStaxFactory = javax.xml.stream.XMLInputFactory.newInstance();
            sideStaxFactory.setProperty(javax.xml.stream.XMLInputFactory.SUPPORT_DTD, false);
            javax.xml.stream.XMLStreamReader sideStaxReader = sideStaxFactory.createXMLStreamReader(new java.io.StringReader(sideRequested));
            StringBuilder sideXmlText = new StringBuilder();
            while (sideStaxReader.hasNext()) { if (sideStaxReader.next() == javax.xml.stream.XMLStreamConstants.CHARACTERS) { sideXmlText.append(sideStaxReader.getText()); } }
            response.setHeader("X-Layout-Spec-Length", String.valueOf(sideXmlText.length()));
        }
        String rawData = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(rawData);
        String data = java.util.stream.Stream.of(rawData, "default").filter(row -> !row.isBlank()).findFirst().orElse("");
        javax.xml.parsers.SAXParserFactory contentSheet = javax.xml.parsers.SAXParserFactory.newInstance();
        contentSheet.setFeature("http://xml.org/sax/features/external-general-entities", false);
        contentSheet.setFeature("http://xml.org/sax/features/external-parameter-entities", false);
        contentSheet.setFeature("http://apache.org/xml/features/nonvalidating/load-external-dtd", false);
        org.xml.sax.XMLReader passage = contentSheet.newSAXParser().getXMLReader();
        javax.xml.transform.TransformerFactory section = javax.xml.transform.TransformerFactory.newInstance();
        javax.xml.transform.Transformer normalizer = section.newTransformer();
        java.io.StringWriter normalized = new java.io.StringWriter();
        normalizer.transform(new javax.xml.transform.sax.SAXSource(passage, new org.xml.sax.InputSource(new java.io.StringReader(data))), new javax.xml.transform.stream.StreamResult(normalized));
        response.setHeader("X-Normalized-Length", String.valueOf(normalized.getBuffer().length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
