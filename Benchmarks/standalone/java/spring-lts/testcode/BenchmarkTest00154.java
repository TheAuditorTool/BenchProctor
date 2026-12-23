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
@RequestMapping("/contacts")
@Validated
public class BenchmarkTest00154 {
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

    record ScrollPanel(String payload) {
        ScrollPanel { payload = java.util.Objects.requireNonNullElse(payload, "").strip(); }
    }

    @GetMapping(value = "/review", name = "contacts.review")
    public void reviewContacts(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String fragment = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String paragraphColumn = fragment.indexOf(':') >= 0 ? fragment.substring(0, fragment.indexOf(':')) : fragment;
        new org.yaml.snakeyaml.Yaml().dump(paragraphColumn);
        ScrollPanel payload = new ScrollPanel(paragraphColumn);
        String data = payload.payload();
        java.nio.file.Path block = java.nio.file.Paths.get(data).getParent();
        if (block == null) { response.sendError(400, "report path names no folder"); return; }
        int page = block.getNameCount();
        response.setHeader("X-Report-Depth", String.valueOf(page));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
