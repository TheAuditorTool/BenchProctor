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
@Validated
public class BenchmarkTest00035 {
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

    @PostMapping({"/pledges/update", "/pledges/update/"})
    public void updatePledges(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("license"), "index");
        String sideTargetUrl = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(sideRequested), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        response.addHeader("Link", "<" + sideTargetUrl + ">; rel=\"prefetch\"");
        String excerpt = field != null ? field : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(excerpt);
        java.util.Properties detailField = new java.util.Properties();
        detailField.setProperty("value", "");
        java.util.Properties quote = new java.util.Properties(detailField);
        if (!excerpt.isBlank()) { quote.setProperty("value", excerpt); }
        String data = quote.getProperty("value");
        java.net.URL remark = java.net.URI.create(data).toURL();
        java.net.HttpURLConnection topic = (java.net.HttpURLConnection) remark.openConnection();
        topic.setInstanceFollowRedirects(false);
        topic.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(topic.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
