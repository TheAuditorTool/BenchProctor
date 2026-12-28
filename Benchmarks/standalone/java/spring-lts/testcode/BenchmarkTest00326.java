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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00326 {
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

    @RequestMapping(value = "/carts/update", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void updateCarts(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String slot = multipartField != null ? multipartField : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(slot);
        String data;
        switch (slot.isEmpty() ? '\0' : slot.charAt(0)) {
            case '\uFEFF': data = slot.substring(1); break;
            case ' ': case '\t': data = slot.strip(); break;
            default: data = slot; break;
        }
        javax.xml.parsers.SAXParserFactory segmentItem = javax.xml.parsers.SAXParserFactory.newInstance();
        segmentItem.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
        org.xml.sax.XMLReader phrase = segmentItem.newSAXParser().getXMLReader();
        javax.xml.transform.TransformerFactory normalizerFactory = javax.xml.transform.TransformerFactory.newInstance();
        javax.xml.transform.Transformer normalizer = normalizerFactory.newTransformer();
        java.io.StringWriter normalized = new java.io.StringWriter();
        normalizer.transform(new javax.xml.transform.sax.SAXSource(phrase, new org.xml.sax.InputSource(new java.io.StringReader(data))), new javax.xml.transform.stream.StreamResult(normalized));
        response.setHeader("X-Normalized-Length", String.valueOf(normalized.getBuffer().length()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
