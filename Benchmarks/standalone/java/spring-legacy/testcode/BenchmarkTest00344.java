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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00344 {
    private static class JournalExtent {
        @javax.validation.constraints.NotNull
        public String payload;
        public JournalExtent() {}
        public JournalExtent(String payload) { this.payload = payload; }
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

    @RequestMapping(value = "/loans/settle", method = RequestMethod.POST)
    @ResponseBody
    public void settleLoans(@Valid @RequestBody JournalExtent req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String cell = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(cell);
        String data = cell;
        while (data.endsWith(" ") || data.endsWith("\t")) { data = data.substring(0, data.length() - 1); }
        class LedgerPanel {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.%\\-]+$") final String value;
            LedgerPanel(String value) { this.value = value; }
        }
        javax.validation.Validator columnStrip = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!columnStrip.validate(new LedgerPanel(data)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        System.err.println("user action: " + data);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
