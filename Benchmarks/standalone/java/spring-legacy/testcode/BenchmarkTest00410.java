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
public class BenchmarkTest00410 {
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

    @RequestMapping(path = {"/tasks/unlock", "/tasks/unlock/"}, method = RequestMethod.GET)
    public void unlockTasks(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sentence = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(sentence);
        String data = java.net.URLDecoder.decode(sentence, java.nio.charset.StandardCharsets.UTF_8);
        java.util.Map<String, String> sentenceStrip = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String field = sentenceStrip.get(data);
        if (field == null) { response.sendError(400, "unknown destination"); return; }
        response.setContentType("text/html;charset=UTF-8");
        String refreshPage = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + org.owasp.encoder.Encode.forHtmlAttribute(field) + "\">";
        response.getWriter().print(refreshPage);
    }
}
