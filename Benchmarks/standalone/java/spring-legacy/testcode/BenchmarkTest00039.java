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
@RequestMapping("/donations")
@Validated
public class BenchmarkTest00039 {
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

    @GetMapping(value = "/price", name = "donations.price")
    public void priceDonations(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String notice = authorization != null ? authorization : "";
        new org.yaml.snakeyaml.Yaml().dump(notice);
        String data;
        try { data = new String(java.util.Base64.getDecoder().decode(notice), java.nio.charset.StandardCharsets.UTF_8); }
        catch (IllegalArgumentException inputError) { data = notice; }
        String sideRequested = request.getHeader("X-Avatar");
        if (sideRequested != null) {
            java.util.Set<String> portionBatch = java.util.Set.of("config.json", "index.html");
            if (!portionBatch.contains(sideRequested)) { response.sendError(403); return; }
            String sideCheckedPath = "/var/app/data/" + sideRequested;
            response.setHeader("X-Avatar-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        }
        java.nio.file.Path extent = java.nio.file.Files.createTempFile(java.nio.file.Paths.get("/var/app/staging"), "upload-", ".part");
        java.nio.file.Files.write(extent, "data".getBytes(java.nio.charset.StandardCharsets.UTF_8));
        java.nio.file.Files.move(extent, java.nio.file.Paths.get("/var/app/data/" + data), java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
