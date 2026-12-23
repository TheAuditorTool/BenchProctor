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
public class BenchmarkTest00412 {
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

    @RequestMapping(path = {"/trips/create", "/trips/create/"}, method = RequestMethod.POST)
    public void createTrips(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String cell = field != null ? field : "";
        new org.yaml.snakeyaml.Yaml().dump(cell);
        String data = java.util.Optional.ofNullable(cell).filter(v -> !v.isBlank()).map(String::strip).orElseGet(() -> cell);
        if (!data.matches("^[\\t\\n\\r\\x20-\\x7e]+$")) { response.sendError(400); return; }
        java.util.Map<String, Object> draftPart = (java.util.Map<String, Object>) request.getSession().getAttribute("profile");
        if (draftPart == null) {
            draftPart = new java.util.concurrent.ConcurrentHashMap<>();
            request.getSession().setAttribute("profile", draftPart);
        }
        draftPart.putAll(java.util.Map.of("displayName", data));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
