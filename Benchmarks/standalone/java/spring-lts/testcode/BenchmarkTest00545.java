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
public class BenchmarkTest00545 {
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

    @GetMapping({"/bookings/lock", "/bookings/lock/"})
    public void lockBookings(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String listing = referer != null ? referer : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(listing);
        String data = listing.substring(0, Math.min(listing.length(), 1048576));
        String subjectField;
        try (java.util.Scanner fragment = new java.util.Scanner(data)) {
            subjectField = fragment.findInLine("TCK-[0-9]{6}");
        }
        if (subjectField == null) { response.sendError(400, "no ticket reference"); return; }
        String sentence = subjectField.substring(4);
        response.setHeader("X-Ticket-Number", sentence);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
