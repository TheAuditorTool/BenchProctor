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
public class BenchmarkTest00300 {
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

    @PostMapping(path="/pledges/publish", consumes="multipart/form-data")
    public void publishPledges(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String detail = multipartField != null ? multipartField : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(detail);
        java.io.StringWriter memoLeaf = new java.io.StringWriter();
        new java.io.PrintWriter(memoLeaf).printf("%s", detail);
        String data = memoLeaf.toString();
        String element = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(data), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL note = java.net.URI.create(element).toURL();
        java.net.HttpURLConnection row = (java.net.HttpURLConnection) note.openConnection();
        row.setInstanceFollowRedirects(false);
        row.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(row.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
