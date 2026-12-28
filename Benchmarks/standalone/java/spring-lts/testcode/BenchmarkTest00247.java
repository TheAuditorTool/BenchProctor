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
public class BenchmarkTest00247 {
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

    @GetMapping({"/parcels/reschedule", "/parcels/reschedule/"})
    public void rescheduleParcels(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String subject = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String elementSheet = subject.indexOf(':') >= 0 ? subject.substring(0, subject.indexOf(':')) : subject;
        new org.yaml.snakeyaml.Yaml().dump(elementSheet);
        String data = elementSheet.isEmpty() ? "default" : elementSheet;
        java.util.Date listing = java.util.Optional.ofNullable(new java.text.SimpleDateFormat("yyyy-MM-dd").parse(data, new java.text.ParsePosition(0))).orElse(new java.util.Date(0L));
        long section = listing.getTime();
        response.setHeader("X-Delivery-Epoch", String.valueOf(section));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
