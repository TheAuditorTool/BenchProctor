// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import jakarta.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/bookings")
@Validated
public class BenchmarkTest00327 {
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

    @PostMapping(value = "/reschedule", name = "bookings.reschedule", consumes = "multipart/form-data")
    public void rescheduleBookings(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String extent = new String(upload.getBytes(), java.nio.charset.StandardCharsets.UTF_8);
        java.util.List<String> sectionExtent = new java.util.ArrayList<>();
        for (String row : extent.split(",")) { sectionExtent.add(row.trim()); }
        String data = String.join(",", sectionExtent);
        String portion = data.matches("^(info|warn|error|debug)$") ? data : "info";
        System.err.println("user action: " + portion);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
