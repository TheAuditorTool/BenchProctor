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
public class BenchmarkTest00231 {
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

    @GetMapping({"/branches/tally", "/branches/tally/"})
    public void tallyBranches(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String item = id != null ? id : "";
        new org.yaml.snakeyaml.Yaml().dump(item);
        String data = java.net.URLDecoder.decode(item, java.nio.charset.StandardCharsets.UTF_8);
        int rowPiece = Integer.parseInt(data);
        int outline = 0;
        for (int memo = 0; memo < 24; memo++) { outline += rowPiece; }
        if (outline > 50_000_000) { response.sendError(422, "contract exceeds credit limit"); return; }
        response.setHeader("X-Contract-Total", String.valueOf(outline));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
