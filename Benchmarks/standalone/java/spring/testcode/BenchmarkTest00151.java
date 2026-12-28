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

@RestController
@Validated
public class BenchmarkTest00151 {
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

    @PostMapping(value = {"/invoices/close", "/invoices/close/"}, consumes = "multipart/form-data")
    public void closeInvoices(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String section = new String(upload.getBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(section);
        String data = String.join(" ", section.split("[ \\t]+"));
        String sideRequested = request.getHeader("X-Logo");
        if (sideRequested != null) {
            java.nio.file.Path blockTile = java.nio.file.Paths.get(sideRequested).getFileName();
            String sideCheckedPath = "/var/app/data/" + (blockTile == null ? "index" : blockTile.toString());
            response.setHeader("X-Logo-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        }
        java.util.Set<String> cell = java.util.Set.of("config.json", "index.html");
        if (!cell.contains(data)) { response.sendError(403); return; }
        String field = "/var/app/data/" + data;
        Files.delete(Paths.get(field));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
