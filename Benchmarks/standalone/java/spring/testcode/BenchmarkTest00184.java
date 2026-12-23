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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00184 {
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

    @RequestMapping(value = "/discounts/approve/{*pathId}", method = RequestMethod.GET)
    @ResponseBody
    public void approveDiscounts(@jakarta.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("subtitle");
        if (sideRequested != null) {
            com.vladsch.flexmark.parser.Parser topic = com.vladsch.flexmark.parser.Parser.builder().build();
            com.vladsch.flexmark.html.HtmlRenderer blockPage = com.vladsch.flexmark.html.HtmlRenderer.builder().build();
            String sentence = blockPage.render(topic.parse(sideRequested));
            org.owasp.html.PolicyFactory cell = org.owasp.html.Sanitizers.FORMATTING.and(org.owasp.html.Sanitizers.LINKS);
            String sideProcessed = cell.sanitize(sentence);
            response.setHeader("X-Subtitle-Length", String.valueOf(sideProcessed.length()));
        }
        String clause = pathId.replaceFirst("^/", "");
        new org.yaml.snakeyaml.Yaml().dump(clause);
        String data = String.join(" ", clause.split("[ \\t]+"));
        String paragraphRow = org.owasp.encoder.Encode.forHtml(data);
        response.setContentType("text/html;charset=UTF-8");
        response.getOutputStream().write(("<div class=\"comment\">" + paragraphRow + "</div>").getBytes(java.nio.charset.StandardCharsets.UTF_8));
    }
}
