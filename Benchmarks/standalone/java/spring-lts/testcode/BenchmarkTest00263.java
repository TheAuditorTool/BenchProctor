// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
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
public class BenchmarkTest00263 {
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

    @RequestMapping(path = {"/visits/transfer", "/visits/transfer/"}, method = RequestMethod.GET)
    public void transferVisits(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getHeader("X-Tab"), "all");
        String stripRow = sideRequested.matches("^(config|data|index|schema)$") ? sideRequested : "config";
        response.setHeader("X-Tab", stripRow);
        String detailSheet = xCustomHeader != null ? xCustomHeader : "";
        new org.yaml.snakeyaml.Yaml().dump(detailSheet);
        java.util.regex.Matcher draftItem = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(detailSheet);
        String data = draftItem.matches() ? draftItem.group(1) : "";
        String slotPage = data.matches("^(config|data|index|schema)$") ? data : "config";
        Files.write(Paths.get("/var/uploads/" + slotPage), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
