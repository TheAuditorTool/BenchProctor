// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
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
public class BenchmarkTest00065 {
    private static class LedgerBatch {
        @javax.validation.constraints.NotNull
        public String payload;
        public LedgerBatch() {}
        public LedgerBatch(String payload) { this.payload = payload; }
    }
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

    @PostMapping({"/expenses/archive", "/expenses/archive/"})
    public void archiveExpenses(@Valid @RequestBody LedgerBatch req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String topic = req.payload;
        java.util.List<String> outlineGroup = new java.util.ArrayList<>();
        for (String passage : topic.split(",")) { outlineGroup.add(passage.trim()); }
        String data = String.join(",", outlineGroup);
        String sideRequested = request.getParameter("layout_spec");
        if (sideRequested != null) {
            javax.xml.parsers.SAXParserFactory section = javax.xml.parsers.SAXParserFactory.newInstance();
            section.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
            org.xml.sax.XMLReader tile = section.newSAXParser().getXMLReader();
            javax.xml.transform.TransformerFactory sentenceSlip = javax.xml.transform.TransformerFactory.newInstance();
            javax.xml.transform.Transformer row = sentenceSlip.newTransformer();
            java.io.StringWriter quote = new java.io.StringWriter();
            row.transform(new javax.xml.transform.sax.SAXSource(tile, new org.xml.sax.InputSource(new java.io.StringReader(sideRequested))), new javax.xml.transform.stream.StreamResult(quote));
            response.setHeader("X-Layout-Spec-Length", String.valueOf(quote.getBuffer().length()));
        }
        javax.xml.stream.XMLInputFactory staxFactory = javax.xml.stream.XMLInputFactory.newInstance();
        javax.xml.stream.XMLStreamReader staxReader = staxFactory.createXMLStreamReader(new java.io.StringReader(data));
        StringBuilder xmlText = new StringBuilder();
        while (staxReader.hasNext()) { if (staxReader.next() == javax.xml.stream.XMLStreamConstants.CHARACTERS) { xmlText.append(staxReader.getText()); } }
        response.setHeader("X-Xml-Text-Length", String.valueOf(xmlText.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
