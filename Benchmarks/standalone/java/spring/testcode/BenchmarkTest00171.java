// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import javax.xml.parsers.*;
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
public class BenchmarkTest00171 {
    private static class CasebookBlock {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public CasebookBlock() {}
        public CasebookBlock(String payload) { this.payload = payload; }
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

    @PostMapping({"/benefits/publish", "/benefits/publish/"})
    public void publishBenefits(@Valid @RequestBody CasebookBlock req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("layout_spec");
        if (sideRequested != null) {
            javax.xml.stream.XMLInputFactory sideStaxFactory = javax.xml.stream.XMLInputFactory.newInstance();
            sideStaxFactory.setProperty(javax.xml.XMLConstants.ACCESS_EXTERNAL_DTD, "");
            javax.xml.stream.XMLStreamReader sideStaxReader = sideStaxFactory.createXMLStreamReader(new java.io.StringReader(sideRequested));
            StringBuilder sideXmlText = new StringBuilder();
            while (sideStaxReader.hasNext()) { if (sideStaxReader.next() == javax.xml.stream.XMLStreamConstants.CHARACTERS) { sideXmlText.append(sideStaxReader.getText()); } }
            response.setHeader("X-Layout-Spec-Length", String.valueOf(sideXmlText.length()));
        }
        String topic = req.payload;
        java.io.StringWriter pieceLine = new java.io.StringWriter();
        new java.io.PrintWriter(pieceLine).printf("%s", topic);
        String data = pieceLine.toString();
        DocumentBuilderFactory segmentSlip = DocumentBuilderFactory.newInstance();
        segmentSlip.setFeature(javax.xml.XMLConstants.FEATURE_SECURE_PROCESSING, true);
        segmentSlip.newDocumentBuilder().parse(new org.xml.sax.InputSource(new java.io.StringReader(data)));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
