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
public class BenchmarkTest00069 {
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

    @GetMapping("/shipments/resume")
    public void resumeShipments(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Section"), "all");
        if (!sideRequested.matches("^[a-zA-Z0-9 _.\\-]+$")) { response.sendError(400); return; }
        response.setHeader("X-Section", sideRequested);
        String piece = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(piece);
        String data = piece.isEmpty() ? "default" : piece;
        java.util.Map<String, Object> captionExtent = (java.util.Map<String, Object>) request.getSession().getAttribute("profile");
        if (captionExtent == null) {
            captionExtent = new java.util.concurrent.ConcurrentHashMap<>();
            request.getSession().setAttribute("profile", captionExtent);
        }
        captionExtent.putAll(java.util.Map.of("displayName", data));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
