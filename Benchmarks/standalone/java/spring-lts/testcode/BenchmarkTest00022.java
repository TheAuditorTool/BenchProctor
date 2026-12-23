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
public class BenchmarkTest00022 {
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

    @PostMapping({"/vouchers/close", "/vouchers/close/"})
    public void closeVouchers(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String content = field != null ? field : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(content);
        String data = java.net.URLDecoder.decode(content, java.nio.charset.StandardCharsets.UTF_8);
        String sideRequested = request.getHeader("X-Editor");
        if (sideRequested != null) {
            java.util.List<Process> noticeBatch = ProcessBuilder.startPipeline(java.util.List.of(new ProcessBuilder("getent", "passwd", "--", sideRequested), new ProcessBuilder("cut", "-d:", "-f1")));
            noticeBatch.get(noticeBatch.size() - 1).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        }
        if (!data.matches("^[a-zA-Z0-9_.%]+$")) { response.sendError(400); return; }
        ProcessBuilder outline = new ProcessBuilder().redirectErrorStream(true);
        outline.command("/bin/bash", "-c", "ping -c 1 -- " + data);
        outline.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
