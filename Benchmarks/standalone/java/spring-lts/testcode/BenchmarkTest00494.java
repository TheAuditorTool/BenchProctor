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
public class BenchmarkTest00494 {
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

    @PostMapping({"/memberships/track", "/memberships/track/"})
    public void trackMemberships(@jakarta.validation.constraints.Size(max = 100) @RequestParam("tags") java.util.List<String> tags, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(caption);
        java.util.Map<String, String> sectionLot = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        sectionLot.putAll(java.util.Map.of("value", caption));
        String data = sectionLot.get("value");
        java.util.Date listing = new java.text.SimpleDateFormat("yyyy-MM-dd").parse(data, new java.text.ParsePosition(0));
        if (listing != null) {
            long fragment = listing.getTime();
            response.setHeader("X-Delivery-Epoch", String.valueOf(fragment));
        } else { response.sendError(400, "unreadable delivery date"); return; }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
