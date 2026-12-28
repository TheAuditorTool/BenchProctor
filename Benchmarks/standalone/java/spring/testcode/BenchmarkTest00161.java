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
@Validated
public class BenchmarkTest00161 {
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

    @RequestMapping(path = {"/invoices/archive", "/invoices/archive/"}, method = RequestMethod.GET)
    public void archiveInvoices(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String extent = xCustomHeader != null ? xCustomHeader : "";
        new org.yaml.snakeyaml.Yaml().dump(extent);
        java.util.function.Function<String,String> memoItem = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = memoItem.apply(extent);
        int card = Integer.parseInt(data);
        int listing = card * 1250;
        if (listing > 5_000_000) { response.sendError(422, "order exceeds credit limit"); return; }
        response.setHeader("X-Order-Total", String.valueOf(listing));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
