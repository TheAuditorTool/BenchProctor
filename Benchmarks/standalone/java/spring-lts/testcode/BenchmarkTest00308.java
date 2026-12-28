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
public class BenchmarkTest00308 {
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

    @RequestMapping(value = "/lots/reschedule", method = RequestMethod.GET)
    @ResponseBody
    public void rescheduleLots(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Forwarded-Host") String forwardedHost, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String fragment = forwardedHost != null ? forwardedHost : "";
        new org.yaml.snakeyaml.Yaml().dump(fragment);
        String data = java.util.stream.Stream.of(fragment, "default").filter(phraseStrip -> !phraseStrip.isBlank()).findFirst().orElse("");
        String sentence;
        try (java.util.Scanner listing = new java.util.Scanner(data)) {
            sentence = listing.findInLine("TCK-[0-9]{6}");
        }
        if (sentence != null) {
            String subject = sentence.substring(4);
            response.setHeader("X-Ticket-Number", subject);
        } else { response.sendError(400, "no ticket reference"); return; }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
