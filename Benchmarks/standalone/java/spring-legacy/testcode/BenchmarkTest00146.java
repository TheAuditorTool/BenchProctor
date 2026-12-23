// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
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
public class BenchmarkTest00146 {
    private static class JournalTile {
        @javax.validation.constraints.NotNull
        public String payload;
        public JournalTile() {}
        public JournalTile(String payload) { this.payload = payload; }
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

    @PostMapping("/pledges/transfer")
    public void transferPledges(@Valid @RequestBody JournalTile req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String detail = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(detail);
        String data = java.util.Arrays.stream(detail.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        String sideRequested = request.getParameter("section");
        if (sideRequested != null) {
            class LedgerGroup {
                @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.%~\\-]+$") final String sideValue;
                LedgerGroup(String sideValue) { this.sideValue = sideValue; }
            }
            javax.validation.Validator detailTile = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
            if (!detailTile.validate(new LedgerGroup(sideRequested)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
            response.setHeader("X-Section", sideRequested);
        }
        javax.xml.xpath.XPath xpath = javax.xml.xpath.XPathFactory.newInstance().newXPath();
        Double matchingUsers = xpath.evaluateExpression("count(/users/user[@name='" + data + "'])", new org.xml.sax.InputSource("/var/app/data/users.xml"), Double.class);
        response.setHeader("X-User-Count", String.valueOf(matchingUsers));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
