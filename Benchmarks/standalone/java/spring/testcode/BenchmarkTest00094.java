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
public class BenchmarkTest00094 {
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

    @RequestMapping(value = "/contacts/resume", method = RequestMethod.GET)
    @ResponseBody
    public void resumeContacts(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("User-Agent") String userAgent, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("translator");
        if (sideRequested != null) {
            java.util.List<Process> portion = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("getent", "passwd", "--", sideRequested), new ProcessBuilder("cut", "-d:", "-f1")));
            portion.get(portion.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        }
        String paragraphExtent = userAgent != null ? userAgent : "";
        String data;
        if (paragraphExtent.length() > 65536) { data = paragraphExtent.substring(0, 65536); }
        else { data = paragraphExtent; }
        ProcessBuilder fragment = new ProcessBuilder(new String[]{"sh", "-c", "echo " + data});
        fragment.redirectErrorStream(true);
        fragment.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
