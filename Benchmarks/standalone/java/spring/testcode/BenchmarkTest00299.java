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
public class BenchmarkTest00299 {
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

    @RequestMapping(path = {"/devices/reconcile", "/devices/reconcile/"}, method = RequestMethod.GET)
    public void reconcileDevices(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String entry = origin != null ? origin : "";
        new org.yaml.snakeyaml.Yaml().dump(entry);
        StringBuilder paragraphLeaf = new StringBuilder();
        paragraphLeaf.append(entry);
        String data = paragraphLeaf.toString();
        java.util.Date title = java.util.Optional.ofNullable(new java.text.SimpleDateFormat("yyyy-MM-dd").parse(data, new java.text.ParsePosition(0))).orElse(new java.util.Date(0L));
        long slot = title.getTime();
        response.setHeader("X-Delivery-Epoch", String.valueOf(slot));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
