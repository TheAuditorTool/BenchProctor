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
@RequestMapping("/lessons")
@Validated
public class BenchmarkTest00355 {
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

    @PostMapping(value = "/approve", name = "lessons.approve", consumes = "application/xml")
    public void approveLessons(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String fieldSlip = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(fieldSlip);
        java.util.Map.Entry<String, Boolean> extent = fieldSlip.startsWith("\uFEFF") ? java.util.Map.entry(fieldSlip.substring(1), true) : java.util.Map.entry(fieldSlip, false);
        String data = extent.getValue() ? extent.getKey().strip() : extent.getKey();
        try (java.io.BufferedWriter exportOut = java.nio.file.Files.newBufferedWriter(java.nio.file.Paths.get("/var/app/exports/contacts.csv"), java.nio.charset.StandardCharsets.UTF_8, java.nio.file.StandardOpenOption.CREATE, java.nio.file.StandardOpenOption.APPEND)) {
            exportOut.write(data + ",active" + System.lineSeparator());
        }
        response.setHeader("X-Export-Ready", "/exports/contacts.csv");
    }
}
