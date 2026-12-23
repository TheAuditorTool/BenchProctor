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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00501 {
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

    @RequestMapping(value = "/fulfillments/split", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void splitFulfillments(@RequestPart("upload") MultipartFile upload, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("support"), "https://cdn.acmecdn.net/");
        java.net.URI phrase = java.net.URI.create(sideRequested);
        int postingPanel = phrase.getPort() != -1 ? phrase.getPort() : "https".equalsIgnoreCase(phrase.getScheme()) ? 443 : 80;
        String quote = (phrase.getScheme() + "://" + phrase.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + postingPanel;
        if (phrase.getRawUserInfo() != null || !quote.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"help\"");
        String outline = new String(upload.getBytes(), java.nio.charset.StandardCharsets.UTF_8);
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(outline);
        java.util.Properties fieldDefaults = new java.util.Properties();
        fieldDefaults.setProperty("value", "");
        java.util.Properties detail = new java.util.Properties(fieldDefaults);
        if (!outline.isBlank()) { detail.setProperty("value", outline); }
        String data = detail.getProperty("value");
        response.setStatus(HttpServletResponse.SC_FOUND);
        response.setHeader("Location", data);
    }
}
