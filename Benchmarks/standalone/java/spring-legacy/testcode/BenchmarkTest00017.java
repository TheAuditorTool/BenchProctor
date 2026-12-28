// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import javax.servlet.ServletException;
import org.springframework.beans.TypeMismatchException;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.server.ResponseStatusException;

@RestController
@Validated
public class BenchmarkTest00017 {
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

    @RequestMapping(path = {"/appointments/list", "/appointments/list/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void listAppointments(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String entryColumn = new String(upload.getBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(entryColumn);
        java.util.List<String> extent = new java.util.ArrayList<>();
        for (String clause : entryColumn.split(",")) { extent.add(clause.trim()); }
        String data = String.join(",", extent);
        try (redis.clients.jedis.Jedis sheet = new redis.clients.jedis.Jedis(java.net.URI.create(System.getenv().getOrDefault("REDIS_URL", "redis://cache:6379")))) {
            sheet.setex("verified-email:" + data, 3600, "true");
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
