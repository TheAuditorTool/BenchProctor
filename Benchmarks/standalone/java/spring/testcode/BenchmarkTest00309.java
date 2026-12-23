// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@RestController
@Validated
public class BenchmarkTest00309 {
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

    private static String condenseField(String v) { return v.strip(); }

    @PostMapping({"/carriers/suspend", "/carriers/suspend/"})
    public void suspendCarriers(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("settings");
        if (sideRequested != null) {
            javax.xml.parsers.SAXParserFactory phrase = javax.xml.parsers.SAXParserFactory.newInstance();
            phrase.setFeature("http://xml.org/sax/features/external-general-entities", false);
            phrase.setFeature("http://xml.org/sax/features/external-parameter-entities", false);
            phrase.setFeature("http://apache.org/xml/features/nonvalidating/load-external-dtd", false);
            org.xml.sax.XMLReader blockPage = phrase.newSAXParser().getXMLReader();
            javax.xml.transform.TransformerFactory sideNormalizerFactory = javax.xml.transform.TransformerFactory.newInstance();
            javax.xml.transform.Transformer sideNormalizer = sideNormalizerFactory.newTransformer();
            java.io.StringWriter sideNormalized = new java.io.StringWriter();
            sideNormalizer.transform(new javax.xml.transform.sax.SAXSource(blockPage, new org.xml.sax.InputSource(new java.io.StringReader(sideRequested))), new javax.xml.transform.stream.StreamResult(sideNormalized));
            response.setHeader("X-Settings-Length", String.valueOf(sideNormalized.getBuffer().length()));
        }
        String fieldValue = field != null ? field : "";
        new org.yaml.snakeyaml.Yaml().dump(fieldValue);
        String data = condenseField(fieldValue);
        javax.xml.stream.XMLInputFactory staxFactory = javax.xml.stream.XMLInputFactory.newInstance();
        staxFactory.setProperty(javax.xml.stream.XMLInputFactory.IS_SUPPORTING_EXTERNAL_ENTITIES, false);
        javax.xml.stream.XMLStreamReader staxReader = staxFactory.createXMLStreamReader(new java.io.StringReader(data));
        StringBuilder xmlText = new StringBuilder();
        while (staxReader.hasNext()) { if (staxReader.next() == javax.xml.stream.XMLStreamConstants.CHARACTERS) { xmlText.append(staxReader.getText()); } }
        response.setHeader("X-Xml-Text-Length", String.valueOf(xmlText.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
