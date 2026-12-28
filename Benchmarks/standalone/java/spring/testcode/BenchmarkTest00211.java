// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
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
public class BenchmarkTest00211 {
    private static class DossierField {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public DossierField() {}
        public DossierField(String payload) { this.payload = payload; }
    }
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

    @RequestMapping(value = "/terms/approve", method = RequestMethod.POST)
    @ResponseBody
    public void approveTerms(@Valid @RequestBody DossierField req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String section = req.payload;
        new org.yaml.snakeyaml.Yaml().dump(section);
        String data;
        if (section.length() > 65536) { data = section.substring(0, 65536); }
        else { data = section; }
        if (!data.startsWith("/") || data.startsWith("//") || data.indexOf('\\') >= 0 || data.chars().anyMatch(phraseTile -> phraseTile <= ' ')) { response.sendError(400, "invalid redirect"); return; }
        response.setContentType("text/html;charset=UTF-8");
        String cell = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + org.owasp.encoder.Encode.forHtmlAttribute(data) + "\">";
        response.getWriter().print(cell);
    }
}
