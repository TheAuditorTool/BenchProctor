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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00351 {
    private static class BookletExtent {
        @javax.validation.constraints.NotNull
        public String payload;
        public BookletExtent() {}
        public BookletExtent(String payload) { this.payload = payload; }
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

    @RequestMapping(value = "/clinics/show", method = RequestMethod.POST)
    @ResponseBody
    public void showClinics(@Valid @RequestBody BookletExtent req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Scale");
        if (sideRequested != null) {
            double block;
            try { block = Double.parseDouble(sideRequested); }
            catch (NumberFormatException inputIssue) { response.sendError(400); return; }
            String extentPart = String.valueOf(block);
            response.setHeader("X-Scale", extentPart);
        }
        String slot = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(slot);
        String data = String.join(" ", slot.split("[ \\t]+"));
        XPathFactory xpf = XPathFactory.newInstance();
        XPath xpath = xpf.newXPath();
        String userDepartment = xpath.evaluate("/users/user[@name='" + data + "']/department", new org.xml.sax.InputSource("/var/app/data/users.xml"));
        response.setHeader("X-User-Department", userDepartment);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
