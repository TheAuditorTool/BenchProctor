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
@RequestMapping("/contacts")
@Validated
public class BenchmarkTest00346 {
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

    @GetMapping(value = "/lock/{*pathId}", name = "contacts.lock")
    public void lockContacts(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("previous");
        if (sideRequested != null) {
            if (!sideRequested.startsWith("/") || sideRequested.startsWith("//") || sideRequested.indexOf('\\') >= 0 || sideRequested.chars().anyMatch(field -> field <= ' ')) { response.sendError(400, "invalid redirect"); return; }
            response.addHeader("Link", "<" + sideRequested + ">; rel=\"related\"");
        }
        String pathValue = pathId.replaceFirst("^/", "");
        new org.yaml.snakeyaml.Yaml().dump(pathValue);
        java.util.Map.Entry<String, Boolean> snapshotTile = pathValue.startsWith("\uFEFF") ? java.util.Map.entry(pathValue.substring(1), true) : java.util.Map.entry(pathValue, false);
        String data = snapshotTile.getValue() ? snapshotTile.getKey().strip() : snapshotTile.getKey();
        java.util.Map<String, String> section = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String listing = section.get(data);
        if (listing == null) { response.sendError(400, "unknown destination"); return; }
        response.setContentType("text/html;charset=UTF-8");
        String noticeField = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + org.owasp.encoder.Encode.forHtmlAttribute(listing) + "\">";
        response.getWriter().print(noticeField);
    }
}
