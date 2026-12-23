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
@RequestMapping("/discounts")
@Validated
public class BenchmarkTest00139 {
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

    @PostMapping(value = "/extend", name = "discounts.extend", consumes = "text/plain")
    public void extendDiscounts(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("layout_spec");
        if (sideRequested != null) {
            javax.xml.stream.XMLInputFactory sheetSlip = javax.xml.stream.XMLInputFactory.newInstance();
            sheetSlip.setProperty(javax.xml.stream.XMLInputFactory.SUPPORT_DTD, false);
            javax.xml.stream.XMLStreamReader block = sheetSlip.createXMLStreamReader(new java.io.StringReader(sideRequested));
            StringBuilder sideXmlText = new StringBuilder();
            while (block.hasNext()) { if (block.next() == javax.xml.stream.XMLStreamConstants.CHARACTERS) { sideXmlText.append(block.getText()); } }
            response.setHeader("X-Layout-Spec-Length", String.valueOf(sideXmlText.length()));
        }
        String rawData = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(rawData);
        String data = java.util.stream.Stream.of(rawData, "default").filter(content -> !content.isBlank()).findFirst().orElse("");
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
