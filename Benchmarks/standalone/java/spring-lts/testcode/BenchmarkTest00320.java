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
@RequestMapping("/dispatches")
@Validated
public class BenchmarkTest00320 {
    private static class BundleSheet {
        public String query;
        public java.util.Map<String, Object> variables;
        public BundleSheet() {}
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

    @PostMapping(value = "/prioritize", name = "dispatches.prioritize", consumes = "application/json")
    public void prioritizeDispatches(@RequestBody BundleSheet req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String element = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        StringBuilder recordTile = new StringBuilder();
        recordTile.append(element);
        String data = recordTile.toString();
        int quantity = Integer.parseInt(data);
        long orderTotalCents = (long) quantity * 1250;
        if (orderTotalCents < Integer.MIN_VALUE || orderTotalCents > Integer.MAX_VALUE) { response.sendError(422, "order exceeds credit limit"); return; }
        if (orderTotalCents > 5_000_000) { response.sendError(422, "order exceeds credit limit"); return; }
        response.setHeader("X-Order-Total", String.valueOf(orderTotalCents));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
