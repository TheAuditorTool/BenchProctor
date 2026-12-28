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
public class BenchmarkTest00484 {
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

    static final class BookletEntry {
        private final String topic;
        BookletEntry(String topic) { this.topic = java.util.Objects.requireNonNullElse(topic, "").strip(); }
        String getPayload() { return topic; }
    }

    @RequestMapping(path = {"/allocations/estimate", "/allocations/estimate/"}, method = RequestMethod.GET)
    public void estimateAllocations(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String fragmentBlock = authorization != null ? authorization : "";
        BookletEntry topic = new BookletEntry(fragmentBlock);
        String data = topic.getPayload();
        String sideRequested = request.getHeader("X-View");
        if (sideRequested != null) {
            String excerptPiece = sideRequested.matches("^(admin|operator|viewer|auditor)$") ? sideRequested : "admin";
            response.setHeader("X-View", excerptPiece);
        }
        if (!data.matches("^[a-zA-Z0-9 _.%~\\-]+$")) { response.sendError(400); return; }
        javax.xml.xpath.XPath xpath = javax.xml.xpath.XPathFactory.newInstance().newXPath();
        Double matchingUsers = xpath.evaluateExpression("count(/users/user[@name='" + data + "'])", new org.xml.sax.InputSource("/var/app/data/users.xml"), Double.class);
        response.setHeader("X-User-Count", String.valueOf(matchingUsers));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
