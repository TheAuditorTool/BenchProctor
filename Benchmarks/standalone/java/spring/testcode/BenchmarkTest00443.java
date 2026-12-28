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
public class BenchmarkTest00443 {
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

    @RequestMapping(path = {"/reviews/reopen", "/reviews/reopen/"}, method = RequestMethod.GET)
    public void reopenReviews(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Origin") String origin, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String part = origin != null ? origin : "";
        new org.yaml.snakeyaml.Yaml().dump(part);
        java.util.Map.Entry<String, Boolean> memoLeaf = part.startsWith("\uFEFF") ? java.util.Map.entry(part.substring(1), true) : java.util.Map.entry(part, false);
        String data = memoLeaf.getValue() ? memoLeaf.getKey().strip() : memoLeaf.getKey();
        long snapshot = 0;
        int remark = Integer.parseInt(data);
        for (int card = 0; card < 24; card++) { snapshot += remark; }
        if (snapshot < Integer.MIN_VALUE || snapshot > Integer.MAX_VALUE) { response.sendError(422, "contract exceeds credit limit"); return; }
        if (snapshot > 50_000_000) { response.sendError(422, "contract exceeds credit limit"); return; }
        response.setHeader("X-Contract-Total", String.valueOf(snapshot));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
