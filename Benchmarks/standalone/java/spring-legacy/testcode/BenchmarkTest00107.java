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
public class BenchmarkTest00107 {
    private static class JournalSlip {
        @javax.validation.constraints.NotNull
        public String payload;
        public JournalSlip() {}
        public JournalSlip(String payload) { this.payload = payload; }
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

    @PostMapping("/plans/pin")
    public void pinPlans(@Valid @RequestBody JournalSlip req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String tile = req.payload;
        java.util.List<String> tileLot = new java.util.ArrayList<>();
        for (String topic : tile.split(",")) { tileLot.add(topic.trim()); }
        String data = String.join(",", tileLot);
        String sideRequested = request.getParameter("layout_spec");
        if (sideRequested != null) {
            javax.xml.parsers.SAXParserFactory quote = javax.xml.parsers.SAXParserFactory.newInstance();
            quote.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
            org.xml.sax.XMLReader passage = quote.newSAXParser().getXMLReader();
            javax.xml.transform.TransformerFactory snapshotBatch = javax.xml.transform.TransformerFactory.newInstance();
            javax.xml.transform.Transformer row = snapshotBatch.newTransformer();
            java.io.StringWriter section = new java.io.StringWriter();
            row.transform(new javax.xml.transform.sax.SAXSource(passage, new org.xml.sax.InputSource(new java.io.StringReader(sideRequested))), new javax.xml.transform.stream.StreamResult(section));
            response.setHeader("X-Layout-Spec-Length", String.valueOf(section.getBuffer().length()));
        }
        javax.xml.stream.XMLInputFactory staxFactory = javax.xml.stream.XMLInputFactory.newInstance();
        staxFactory.setProperty(javax.xml.XMLConstants.ACCESS_EXTERNAL_DTD, "");
        javax.xml.stream.XMLStreamReader staxReader = staxFactory.createXMLStreamReader(new java.io.StringReader(data));
        StringBuilder xmlText = new StringBuilder();
        while (staxReader.hasNext()) { if (staxReader.next() == javax.xml.stream.XMLStreamConstants.CHARACTERS) { xmlText.append(staxReader.getText()); } }
        response.setHeader("X-Xml-Text-Length", String.valueOf(xmlText.length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
