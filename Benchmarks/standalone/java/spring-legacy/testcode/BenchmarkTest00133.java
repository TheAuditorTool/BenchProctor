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
public class BenchmarkTest00133 {
    private static class PortfolioExtent {
        public String query;
        public java.util.Map<String, Object> variables;
        public PortfolioExtent() {}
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

    @PostMapping(value = {"/contacts/close", "/contacts/close/"}, consumes = "application/json")
    public void closeContacts(@RequestBody PortfolioExtent req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        String data = String.format("%.65536s", memo);
        java.util.Date snapshotUnit = new java.text.SimpleDateFormat("yyyy-MM-dd").parse(data, new java.text.ParsePosition(0));
        if (snapshotUnit == null) { response.sendError(400, "unreadable delivery date"); return; }
        long posting = snapshotUnit.getTime();
        response.setHeader("X-Delivery-Epoch", String.valueOf(posting));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
