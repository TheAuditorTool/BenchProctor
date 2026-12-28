// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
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

@RestController
@Validated
public class BenchmarkTest00174 {
    private static class BookletRecord {
        @javax.validation.constraints.NotNull
        public String payload;
        public BookletRecord() {}
        public BookletRecord(String payload) { this.payload = payload; }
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

    @PostMapping("/leases/activate")
    public void activateLeases(@Valid @RequestBody BookletRecord req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Scale");
        if (sideRequested != null) {
            double summaryRow;
            try { summaryRow = Double.parseDouble(sideRequested); }
            catch (NumberFormatException renderFault) { response.sendError(400); return; }
            String contentGroup = String.valueOf(summaryRow);
            response.setHeader("X-Scale", contentGroup);
        }
        String sectionSheet = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(sectionSheet);
        String data = String.join(" ", sectionSheet.split("[ \\t]+"));
        if (!("true".equals(data) || "false".equals(data))) { response.sendError(400); return; }
        XPathFactory xpf = XPathFactory.newInstance();
        XPath xpath = xpf.newXPath();
        String userDepartment = xpath.evaluate("/users/user[@name='" + data + "']/department", new org.xml.sax.InputSource("/var/app/data/users.xml"));
        response.setHeader("X-User-Department", userDepartment);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
