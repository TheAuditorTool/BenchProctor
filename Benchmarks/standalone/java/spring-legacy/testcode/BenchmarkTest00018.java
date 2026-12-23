// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.xml.xpath.*;
import org.springframework.web.bind.annotation.*;
import javax.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00018 {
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

    @RequestMapping(value = "/forecasts/summarize", method = RequestMethod.POST, consumes = "text/plain")
    @ResponseBody
    public void summarizeForecasts(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = rawBody != null ? rawBody : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(heading);
        java.util.Properties contentEntry = new java.util.Properties();
        contentEntry.setProperty("value", "");
        java.util.Properties caption = new java.util.Properties(contentEntry);
        if (!heading.isBlank()) { caption.setProperty("value", heading); }
        String data = caption.getProperty("value");
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Opacity"), "1");
        double card;
        try { card = Double.parseDouble(sideRequested); }
        catch (NumberFormatException fetchIssue) { response.sendError(400); return; }
        String content = String.valueOf(card);
        response.setHeader("X-Opacity", content);
        double cellSlip;
        try { cellSlip = Double.parseDouble(data); }
        catch (NumberFormatException readCause) { response.sendError(400); return; }
        String paragraph = String.valueOf(cellSlip);
        XPathFactory xpf = XPathFactory.newInstance();
        XPath xpath = xpf.newXPath();
        String userDepartment = xpath.evaluate("/users/user[@name='" + paragraph + "']/department", new org.xml.sax.InputSource("/var/app/data/users.xml"));
        response.setHeader("X-User-Department", userDepartment);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
