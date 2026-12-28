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
@RequestMapping("/segments")
@Validated
public class BenchmarkTest00480 {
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

    @GetMapping(value = "/plan", name = "segments.plan")
    public void planSegments(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String paragraph = userAgent != null ? userAgent : "";
        new org.yaml.snakeyaml.Yaml().dump(paragraph);
        java.util.regex.Matcher postingItem = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(paragraph);
        String data = postingItem.matches() ? postingItem.group(1) : "";
        int segment = Integer.parseInt(data);
        int section = segment + 1;
        response.setHeader("X-Alloc-Size", String.valueOf(section));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
