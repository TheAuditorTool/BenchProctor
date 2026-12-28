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
public class BenchmarkTest00023 {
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

    @GetMapping({"/loans/pause", "/loans/pause/"})
    public void pauseLoans(@javax.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String detail = userAgent != null ? userAgent : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(detail);
        String data = detail.replace("\u0000", "");
        class BookletRow {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.%~\\-]+$") final String noteColumn;
            BookletRow(String noteColumn) { this.noteColumn = noteColumn; }
        }
        javax.validation.Validator subjectPanel = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!subjectPanel.validate(new BookletRow(data)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        javax.xml.xpath.XPath xpath = javax.xml.xpath.XPathFactory.newInstance().newXPath();
        Double matchingUsers = xpath.evaluateExpression("count(/users/user[@name='" + data + "'])", new org.xml.sax.InputSource("/var/app/data/users.xml"), Double.class);
        response.setHeader("X-User-Count", String.valueOf(matchingUsers));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
