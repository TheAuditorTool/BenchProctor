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
public class BenchmarkTest00287 {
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

    @PostMapping(path="/collections/transfer", consumes="application/xml")
    public void transferCollections(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String section = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(section);
        String data;
        if (section.length() > 65536) { data = section.substring(0, 65536); }
        else { data = section; }
        javax.xml.parsers.SAXParserFactory recordPiece = javax.xml.parsers.SAXParserFactory.newInstance();
        recordPiece.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
        org.xml.sax.XMLReader clause = recordPiece.newSAXParser().getXMLReader();
        javax.xml.transform.TransformerFactory quote = javax.xml.transform.TransformerFactory.newInstance();
        javax.xml.transform.Transformer normalizer = quote.newTransformer();
        java.io.StringWriter normalized = new java.io.StringWriter();
        normalizer.transform(new javax.xml.transform.sax.SAXSource(clause, new org.xml.sax.InputSource(new java.io.StringReader(data))), new javax.xml.transform.stream.StreamResult(normalized));
        response.setHeader("X-Normalized-Length", String.valueOf(normalized.getBuffer().length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
