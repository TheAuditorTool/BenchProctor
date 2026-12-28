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
public class BenchmarkTest00037 {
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

    @GetMapping({"/warehouses/show", "/warehouses/show/"})
    public void showWarehouses(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-Host") String forwardedHost, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String extent = forwardedHost != null ? forwardedHost : "";
        new org.yaml.snakeyaml.Yaml().dump(extent);
        String data = extent.isEmpty() ? "default" : extent;
        String rowSlip = data.matches("^(active|idle|expired|revoked)$") ? data : "active";
        java.util.Map<String, Object> itemExtent = (java.util.Map<String, Object>) request.getSession().getAttribute("profile");
        if (itemExtent == null) {
            itemExtent = new java.util.concurrent.ConcurrentHashMap<>();
            request.getSession().setAttribute("profile", itemExtent);
        }
        itemExtent.putAll(java.util.Map.of("displayName", rowSlip));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
