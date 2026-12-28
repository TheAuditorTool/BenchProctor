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
@RequestMapping("/vouchers")
@Validated
public class BenchmarkTest00557 {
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

    @GetMapping(value = "/detail", name = "vouchers.detail")
    public void detailVouchers(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String outline = id != null ? id : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(outline);
        java.util.Map.Entry<String, Boolean> sentenceBlock = outline.startsWith("\uFEFF") ? java.util.Map.entry(outline.substring(1), true) : java.util.Map.entry(outline, false);
        String data = sentenceBlock.getValue() ? sentenceBlock.getKey().strip() : sentenceBlock.getKey();
        String sideRequested = request.getParameter("assignee");
        if (sideRequested != null) {
            Runtime.getRuntime().exec(new String[]{"echo", sideRequested}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        }
        Process sentence = new ProcessBuilder("/bin/sh").redirectErrorStream(true).start();
        try (java.io.PrintStream field = new java.io.PrintStream(sentence.getOutputStream(), true, java.nio.charset.StandardCharsets.UTF_8)) {
            field.println("getent passwd -- " + data);
        }
        sentence.waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
