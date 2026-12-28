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
public class BenchmarkTest00001 {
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

    private static String regroupPanel(String s) {
        return s.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;").replace("\"", "&quot;").replace("'", "&#39;");
    }

    @RequestMapping(path = {"/bookings/confirm", "/bookings/confirm/"}, method = RequestMethod.POST, consumes = "text/plain")
    public void confirmBookings(@javax.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String column = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(column);
        java.io.StringWriter pageRecord = new java.io.StringWriter();
        new java.io.PrintWriter(pageRecord).printf("%s", column);
        String data = pageRecord.toString();
        String sideRequested = request.getHeader("X-Greeting");
        if (sideRequested != null) {
            response.setHeader("X-Greeting-Length", String.valueOf(regroupPanel(sideRequested).length()));
        }
        response.getWriter().print("<div>" + data + "</div>");
    }
}
