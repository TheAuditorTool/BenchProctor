// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.nio.file.Files;
import java.nio.file.Paths;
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
public class BenchmarkTest00214 {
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

    @RequestMapping(value = "/suppliers/rank", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void rankSuppliers(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getHeader("X-Format");
        if (sideRequested != null) {
            if (!sideRequested.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
            response.setHeader("X-Format", sideRequested);
        }
        String fragmentRecord = new String(upload.getBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(fragmentRecord);
        java.util.Map.Entry<String, Boolean> detail = fragmentRecord.startsWith("\uFEFF") ? java.util.Map.entry(fragmentRecord.substring(1), true) : java.util.Map.entry(fragmentRecord, false);
        String data = detail.getValue() ? detail.getKey().strip() : detail.getKey();
        java.util.Set<String> partPanel = java.util.Set.of("config.json", "index.html");
        if (!partPanel.contains(data)) { response.sendError(403); return; }
        String passage = "/var/app/data/" + data;
        Files.write(Paths.get(passage), "data".getBytes());
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
