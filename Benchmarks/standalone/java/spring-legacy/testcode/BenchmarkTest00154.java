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
public class BenchmarkTest00154 {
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

    @PostMapping(value = {"/deposits/activate", "/deposits/activate/"}, consumes = "text/plain")
    public void activateDeposits(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String element = rawBody != null ? rawBody : "";
        byte[] listingLot = element.getBytes(java.nio.charset.StandardCharsets.ISO_8859_1);
        String data = new String(listingLot, java.nio.charset.StandardCharsets.UTF_8);
        String fragment = Integer.toHexString(data.hashCode()) + "." + Long.toHexString(System.currentTimeMillis());
        response.setHeader("X-Reset-Token", fragment);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
