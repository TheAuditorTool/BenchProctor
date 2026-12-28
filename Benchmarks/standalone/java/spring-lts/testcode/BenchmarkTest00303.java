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
public class BenchmarkTest00303 {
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

    @RequestMapping(path = {"/jobs/pause", "/jobs/pause/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void pauseJobs(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String fragment = multipartField != null ? multipartField : "";
        new org.yaml.snakeyaml.Yaml().dump(fragment);
        String data = String.join(" ", fragment.split("[ \\t]+"));
        com.fasterxml.jackson.databind.JsonNode panelEntry = new com.fasterxml.jackson.databind.ObjectMapper().readTree(data);
        com.fasterxml.jackson.databind.JsonNode cell = panelEntry.get("coupon");
        if (cell == null) { response.sendError(400, "order names no coupon"); return; }
        String listing = cell.asText();
        response.setHeader("X-Coupon", listing);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
