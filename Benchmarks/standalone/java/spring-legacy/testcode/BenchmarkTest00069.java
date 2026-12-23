// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import javax.servlet.ServletException;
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

    @RequestMapping(path = {"/deposits/summarize", "/deposits/summarize/"}, method = RequestMethod.GET)
    public void summarizeDeposits(@javax.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-Host") String forwardedHost, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String block = forwardedHost != null ? forwardedHost : "";
        new org.yaml.snakeyaml.Yaml().dump(block);
        String data;
        switch (block.isEmpty() ? '\0' : block.charAt(0)) {
            case '\uFEFF': data = block.substring(1); break;
            case ' ': case '\t': data = block.strip(); break;
            default: data = block; break;
        }
        org.yaml.snakeyaml.Yaml sampleEntry = new org.yaml.snakeyaml.Yaml(new org.yaml.snakeyaml.constructor.SafeConstructor(new org.yaml.snakeyaml.LoaderOptions()));
        int page = 0;
        for (Object notice : sampleEntry.loadAll(data)) { if (notice != null) page++; }
        response.setHeader("X-Documents", String.valueOf(page));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
