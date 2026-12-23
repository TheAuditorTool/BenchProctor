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
public class BenchmarkTest00109 {
    private static class BookletItem {
        @javax.validation.constraints.NotNull
        public String payload;
        public BookletItem() {}
        public BookletItem(String payload) { this.payload = payload; }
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

    private static final org.slf4j.Logger LOG = org.slf4j.LoggerFactory.getLogger(BenchmarkTest00109.class);

    @RequestMapping(value = "/invoices/reconcile", method = RequestMethod.POST)
    @ResponseBody
    public void reconcileInvoices(@Valid @RequestBody BookletItem req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String cell = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(cell);
        String data;
        switch (cell.isEmpty() ? '\0' : cell.charAt(0)) {
            case '\uFEFF': data = cell.substring(1); break;
            case ' ': case '\t': data = cell.strip(); break;
            default: data = cell; break;
        }
        String extentLine = data.replaceAll("[\\r\\n]|[A-Za-z0-9]{4,}", "****");
        String searchTerm = extentLine.strip();
        LOG.info("Search requested for " + searchTerm);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
