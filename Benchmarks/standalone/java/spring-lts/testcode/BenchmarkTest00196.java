// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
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
public class BenchmarkTest00196 {
    private static class BundleExtent {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public BundleExtent() {}
        public BundleExtent(String payload) { this.payload = payload; }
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

    @RequestMapping(path = {"/installments/schedule", "/installments/schedule/"}, method = RequestMethod.POST)
    public void scheduleInstallments(@Valid @RequestBody BundleExtent req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String quote = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(quote);
        StringBuilder sectionLot = new StringBuilder();
        sectionLot.append(quote);
        String data = sectionLot.toString();
        String detail = data.replaceAll("[\\r\\n]|[A-Za-z0-9]{4,}", "****");
        System.err.println("user action: " + detail);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
