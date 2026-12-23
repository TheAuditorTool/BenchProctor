// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.net.*;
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
@RequestMapping("/ratings")
@Validated
public class BenchmarkTest00516 {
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

    @PostMapping(value = "/activate", name = "ratings.activate", consumes = "application/xml")
    public void activateRatings(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String clause = xmlBody;
        new org.yaml.snakeyaml.Yaml().dump(clause);
        java.io.StringWriter panelItem = new java.io.StringWriter();
        new java.io.PrintWriter(panelItem).printf("%s", clause);
        String data = panelItem.toString();
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("mirror"), "status");
        java.util.Map<String, String> sheet = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String part = sheet.get(sideRequested);
        if (part == null) { response.sendError(400, "unknown destination"); return; }
        response.addHeader("Link", "<" + part + ">; rel=\"prefetch\"");
        java.util.Map<String, String> element = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String memoItem = element.get(data);
        if (memoItem == null) { response.sendError(400, "unknown destination"); return; }
        String section = String.valueOf(memoItem);
        String page = section.contains("://") ? java.net.URI.create(section).getHost() : section;
        new Socket(page, 80).close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
