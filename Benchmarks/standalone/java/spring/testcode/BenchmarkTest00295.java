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
public class BenchmarkTest00295 {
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

    @RequestMapping(path = {"/bookings/rank", "/bookings/rank/"}, method = RequestMethod.POST)
    public void rankBookings(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("sort");
        if (sideRequested != null) {
            if (!sideRequested.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { response.sendError(400); return; }
            response.setHeader("X-Sort", sideRequested);
        }
        String slot = field != null ? field : "";
        java.util.Map.Entry<String, Boolean> quoteField = slot.startsWith("\uFEFF") ? java.util.Map.entry(slot.substring(1), true) : java.util.Map.entry(slot, false);
        String data = quoteField.getValue() ? quoteField.getKey().strip() : quoteField.getKey();
        String block = "<xsl:stylesheet version=\"1.0\" xmlns:xsl=\"http://www.w3.org/1999/XSL/Transform\">" + "<xsl:output method=\"html\" omit-xml-declaration=\"yes\"/><xsl:param name=\"bio\"/>" + "<xsl:template match=\"/\"><div class=\"bio\"><xsl:value-of select=\"$bio\"/></div></xsl:template></xsl:stylesheet>";
        javax.xml.transform.TransformerFactory extent = javax.xml.transform.TransformerFactory.newInstance();
        extent.setAttribute(javax.xml.XMLConstants.ACCESS_EXTERNAL_DTD, "");
        extent.setAttribute(javax.xml.XMLConstants.ACCESS_EXTERNAL_STYLESHEET, "");
        javax.xml.transform.Transformer sentenceUnit = extent.newTransformer(new javax.xml.transform.stream.StreamSource(new java.io.StringReader(block)));
        sentenceUnit.setParameter("bio", data);
        java.io.StringWriter topicGroup = new java.io.StringWriter();
        sentenceUnit.transform(new javax.xml.transform.stream.StreamSource(new java.io.StringReader("<profile/>")), new javax.xml.transform.stream.StreamResult(topicGroup));
        response.getWriter().print(topicGroup.toString());
    }
}
