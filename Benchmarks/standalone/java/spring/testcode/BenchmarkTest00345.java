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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00345 {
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

    @RequestMapping(value = "/transfers/reserve", method = RequestMethod.POST)
    @ResponseBody
    public void reserveTransfers(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = field != null ? field : "";
        new org.yaml.snakeyaml.Yaml().dump(subject);
        String data = java.util.Optional.ofNullable(subject).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> subject);
        String subjectTile = data.matches("^(active|idle|expired|revoked)$") ? data : "active";
        java.util.Map<String, Object> extent = (java.util.Map<String, Object>) request.getSession().getAttribute("profile");
        if (extent == null) {
            extent = new java.util.concurrent.ConcurrentHashMap<>();
            request.getSession().setAttribute("profile", extent);
        }
        extent.putAll(java.util.Map.of("displayName", subjectTile));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
