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
public class BenchmarkTest00519 {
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

    @RequestMapping(path = {"/rentals/reopen/{*pathId}"}, method = RequestMethod.GET)
    public void reopenRentals(@jakarta.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("subtitle");
        if (sideRequested != null) {
            com.vladsch.flexmark.parser.Parser panel = com.vladsch.flexmark.parser.Parser.builder().build();
            com.vladsch.flexmark.html.HtmlRenderer elementLeaf = com.vladsch.flexmark.html.HtmlRenderer.builder().build();
            String topic = elementLeaf.render(panel.parse(sideRequested));
            org.owasp.html.PolicyFactory segment = org.owasp.html.Sanitizers.FORMATTING.and(org.owasp.html.Sanitizers.LINKS);
            String sideProcessed = segment.sanitize(topic);
            response.setHeader("X-Subtitle-Length", String.valueOf(sideProcessed.length()));
        }
        String sentence = pathId.replaceFirst("^/", "");
        new org.yaml.snakeyaml.Yaml().dump(sentence);
        String data = String.join(" ", sentence.split("[ \\t]+"));
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + data + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
