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
public class BenchmarkTest00429 {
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

    @PostMapping(value = {"/terms/publish", "/terms/publish/"}, consumes = "multipart/form-data")
    public void publishTerms(@javax.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String listing = multipartField != null ? multipartField : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(listing);
        String data;
        if (listing.length() > 65536) { data = listing.substring(0, 65536); }
        else { data = listing; }
        new org.springframework.web.servlet.view.RedirectView(data).render(java.util.Map.of(), request, response);
    }
}
