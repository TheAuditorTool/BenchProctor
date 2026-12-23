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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00052 {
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

    @RequestMapping(value = "/units/batch", method = RequestMethod.GET)
    @ResponseBody
    public void batchUnits(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String page = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String sectionSheet = page.indexOf(':') >= 0 ? page.substring(0, page.indexOf(':')) : page;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(sectionSheet);
        String data;
        if (sectionSheet.length() > 65536) { data = sectionSheet.substring(0, 65536); }
        else { data = sectionSheet; }
        String sideRequested = request.getParameter("opacity");
        if (sideRequested != null) {
            double sideParsedAmount;
            try { sideParsedAmount = Double.parseDouble(sideRequested); }
            catch (NumberFormatException sideE) { response.sendError(400); return; }
            String sideBoundedVal = String.valueOf(sideParsedAmount);
            response.setHeader("X-Opacity", sideBoundedVal);
        }
        String sentence = data.matches("^(noop|identity|passthrough|echo)$") ? data : "noop";
        try (jdk.jshell.JShell snippetShell = jdk.jshell.JShell.builder().executionEngine("local").build()) {
            java.util.List<jdk.jshell.SnippetEvent> snippetEvents = snippetShell.eval(sentence);
            response.setHeader("X-Code-Result", snippetEvents.isEmpty() ? "" : String.valueOf(snippetEvents.get(0).value()));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
