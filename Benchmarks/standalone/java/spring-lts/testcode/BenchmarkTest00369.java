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
public class BenchmarkTest00369 {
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

    @GetMapping({"/listings/pin", "/listings/pin/"})
    public void pinListings(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String segment = userAgent != null ? userAgent : "";
        new org.yaml.snakeyaml.Yaml().dump(segment);
        java.util.regex.Matcher titleGroup = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(segment);
        String data = titleGroup.matches() ? titleGroup.group(1) : "";
        try { Integer.parseInt(data); }
        catch (NumberFormatException loadFault) { response.sendError(400); return; }
        var detailSheet = Math.max(0, Math.min(Integer.parseInt(data), 1048576));
        long postingLeaf = detailSheet;
        long entryExtent = postingLeaf + 1;
        response.setHeader("X-Alloc-Size", String.valueOf(entryExtent));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
