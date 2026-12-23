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
@RequestMapping("/contacts")
@Validated
public class BenchmarkTest00493 {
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

    @PostMapping(value = "/summarize", name = "contacts.summarize")
    public void summarizeContacts(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String fieldValue = field != null ? field : "";
        StringBuilder tile = new StringBuilder();
        tile.append(fieldValue);
        String data = tile.toString();
        String sideRequested = request.getParameter("locale");
        if (sideRequested != null) {
            String contentLot = sideRequested.matches("^(admin|operator|viewer|auditor)$") ? sideRequested : "admin";
            response.setHeader("X-Locale", contentLot);
        }
        double block;
        try { block = Double.parseDouble(data); }
        catch (NumberFormatException handlerIssue) { response.sendError(400); return; }
        String snapshot = String.valueOf(block);
        javax.xml.xpath.XPath xpath = javax.xml.xpath.XPathFactory.newInstance().newXPath();
        javax.xml.xpath.XPathExpression roleQuery = xpath.compile("/users/user[@name='" + snapshot + "']/@role");
        String userRole = roleQuery.evaluate(new org.xml.sax.InputSource("/var/app/data/users.xml"));
        response.setHeader("X-User-Role", userRole);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
