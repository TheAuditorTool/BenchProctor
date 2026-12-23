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
@RequestMapping("/channels")
@Validated
public class BenchmarkTest00312 {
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

    @PostMapping(value = "/close", name = "channels.close")
    public void closeChannels(@jakarta.validation.constraints.Size(max = 100) @RequestParam("tags") java.util.List<String> tags, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String field = (tags != null && !tags.isEmpty() ? tags.get(0) : "") != null ? (tags != null && !tags.isEmpty() ? tags.get(0) : "") : "";
        new org.yaml.snakeyaml.Yaml().dump(field);
        java.util.Map<String, String> memoColumn = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        memoColumn.putAll(java.util.Map.of("value", field));
        String data = memoColumn.get("value");
        int summary = Integer.parseInt(data);
        int phrase = summary + 1;
        response.setHeader("X-Alloc-Size", String.valueOf(phrase));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
