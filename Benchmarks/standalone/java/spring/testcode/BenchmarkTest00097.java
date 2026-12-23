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
public class BenchmarkTest00097 {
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

    @RequestMapping(value = "/surveys/duplicate", method = RequestMethod.GET)
    @ResponseBody
    public void duplicateSurveys(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String topic = xCustomHeader != null ? xCustomHeader : "";
        new org.yaml.snakeyaml.Yaml().dump(topic);
        String data;
        switch (topic.isEmpty() ? '\0' : topic.charAt(0)) {
            case '\uFEFF': data = topic.substring(1); break;
            case ' ': case '\t': data = topic.strip(); break;
            default: data = topic; break;
        }
        org.springframework.web.servlet.FlashMap cardStrip = org.springframework.web.servlet.support.RequestContextUtils.getOutputFlashMap(request);
        cardStrip.put("verifiedNotice", data);
        org.springframework.web.servlet.support.RequestContextUtils.saveOutputFlashMap("/account", request, response);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
