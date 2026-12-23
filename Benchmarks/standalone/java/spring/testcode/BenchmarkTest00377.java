// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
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
public class BenchmarkTest00377 {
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

    private static String assembleStrip(String v) { return v.strip(); }

    @RequestMapping(value = "/tours/duplicate", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void duplicateTours(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sheet = new String(upload.getBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new org.yaml.snakeyaml.Yaml().dump(sheet);
        String data = assembleStrip(sheet);
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("view"), "date");
        java.util.Set<String> topicSheet = java.util.Set.of("ls", "cat", "date", "echo");
        if (!topicSheet.contains(sideRequested)) { response.sendError(403); return; }
        response.setHeader("X-View", sideRequested);
        java.util.Set<String> sample = java.util.Set.of("ls", "cat", "date", "echo");
        if (!sample.contains(data)) { response.sendError(403); return; }
        Runtime.getRuntime().exec(new String[]{data}).waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
