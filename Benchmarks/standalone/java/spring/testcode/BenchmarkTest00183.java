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

@RestController
@Validated
public class BenchmarkTest00183 {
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

    @PostMapping(value = {"/portfolios/settle", "/portfolios/settle/"}, consumes = "multipart/form-data")
    public void settlePortfolios(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String part = new String(upload.getBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new org.yaml.snakeyaml.Yaml().dump(part);
        java.io.StringWriter pageLine = new java.io.StringWriter();
        new java.io.PrintWriter(pageLine).printf("%s", part);
        String data = pageLine.toString();
        String sideRequested = request.getParameter("byline");
        if (sideRequested != null) {
            String detail = sideRequested;
            if (!detail.isEmpty() && "=+-@\t\r".indexOf(detail.charAt(0)) >= 0) { detail = "'" + detail; }
            detail = "\"" + detail.replace("\"", "\"\"") + "\"";
            response.setHeader("X-Byline-Length", String.valueOf(detail.length()));
        }
        String pagePart = data;
        if (!pagePart.isEmpty() && "=+-@\t\r".indexOf(pagePart.charAt(0)) >= 0) { pagePart = "'" + pagePart; }
        pagePart = "\"" + pagePart.replace("\"", "\"\"") + "\"";
        String contactRow = String.join(",", pagePart, "active");
        java.nio.file.Files.writeString(java.nio.file.Paths.get("/var/app/exports/contacts.csv"), "name,status" + System.lineSeparator() + contactRow + System.lineSeparator(), java.nio.charset.StandardCharsets.UTF_8);
        response.setHeader("X-Export-Ready", "/exports/contacts.csv");
    }
}
