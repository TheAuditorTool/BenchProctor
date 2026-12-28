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
public class BenchmarkTest00196 {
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

    private static String condenseExtent(String v) { return v.strip(); }

    @RequestMapping(path = {"/shifts/update", "/shifts/update/"}, method = RequestMethod.GET)
    public void updateShifts(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-Host") String forwardedHost, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String extent = forwardedHost != null ? forwardedHost : "";
        new org.yaml.snakeyaml.Yaml().dump(extent);
        String data = condenseExtent(extent);
        String sideRequested = request.getParameter("title");
        if (sideRequested != null) {
            org.owasp.html.PolicyFactory cardStrip = new org.owasp.html.HtmlPolicyBuilder().allowCommonInlineFormattingElements().toFactory();
            String blockBatch = cardStrip.sanitize(sideRequested);
            response.setHeader("X-Title-Length", String.valueOf(blockBatch.length()));
        }
        if (!data.matches("^[a-zA-Z0-9 _.#%\\-]+$")) { response.sendError(400); return; }
        response.getWriter().print("<div>" + data + "</div>");
    }
}
