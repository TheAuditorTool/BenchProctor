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
@RequestMapping("/wishlists")
@Validated
public class BenchmarkTest00532 {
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

    private static String deliverLeaf(String v) { return v.strip(); }

    @PostMapping(value = "/plan", name = "wishlists.plan", consumes = "text/plain")
    public void planWishlists(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String posting = rawBody != null ? rawBody : "";
        String data = deliverLeaf(posting);
        java.util.Map<String, Object> detailGroup = (java.util.Map<String, Object>) request.getSession().getAttribute("profile");
        if (detailGroup == null) {
            detailGroup = new java.util.concurrent.ConcurrentHashMap<>();
            request.getSession().setAttribute("profile", detailGroup);
        }
        detailGroup.putAll(java.util.Map.of("displayName", data));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
