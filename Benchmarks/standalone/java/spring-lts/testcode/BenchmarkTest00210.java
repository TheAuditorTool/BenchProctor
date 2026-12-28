// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import java.io.*;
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
public class BenchmarkTest00210 {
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

    @PostMapping("/shipments/hold")
    public void holdShipments(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("headline");
        if (sideRequested != null) {
            String subject = sideRequested;
            if (!subject.isEmpty() && "=+-@\t\r".indexOf(subject.charAt(0)) >= 0) { subject = "'" + subject; }
            subject = "\"" + subject.replace("\"", "\"\"") + "\"";
            response.setHeader("X-Headline-Length", String.valueOf(subject.length()));
        }
        String fieldValue = field != null ? field : "";
        new org.yaml.snakeyaml.Yaml().dump(fieldValue);
        java.util.Map<String, String> extentBlock = new java.util.HashMap<>(java.util.Map.of("value", "", "mode", "plain"));
        extentBlock.putAll(java.util.Map.of("value", fieldValue));
        String data = extentBlock.get("value");
        String portion = data.matches("^(public|internal|confidential|restricted)$") ? data : "public";
        response.setContentType("text/csv");
        response.setHeader("Content-Disposition", "attachment; filename=\"export.csv\"");
        response.getWriter().print(portion + ",data\n");
    }
}
