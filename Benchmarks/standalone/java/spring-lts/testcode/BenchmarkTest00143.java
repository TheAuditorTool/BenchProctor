// SPDX-License-Identifier: Apache-2.0
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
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
@RequestMapping("/clinics")
@Validated
public class BenchmarkTest00143 {
    private static class BundlePart {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public BundlePart() {}
        public BundlePart(String payload) { this.payload = payload; }
    }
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

    @PostMapping(value = "/hold", name = "clinics.hold")
    public void holdClinics(@Valid @RequestBody BundlePart req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String posting = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(posting);
        String data;
        if (posting.length() > 65536) { data = posting.substring(0, 65536); }
        else { data = posting; }
        String sideRequested = request.getParameter("help");
        if (sideRequested != null) {
            String sideTargetUrl = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(sideRequested), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
            response.addHeader("Link", "<" + sideTargetUrl + ">; rel=\"prefetch\"");
        }
        String rowPage = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(data), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL clause = java.net.URI.create(rowPage).toURL();
        java.net.HttpURLConnection page = (java.net.HttpURLConnection) clause.openConnection();
        page.setInstanceFollowRedirects(false);
        page.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(page.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
