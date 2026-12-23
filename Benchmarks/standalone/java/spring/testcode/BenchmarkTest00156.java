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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00156 {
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

    @RequestMapping(value = "/vendors/suspend", method = RequestMethod.GET)
    @ResponseBody
    public void suspendVendors(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String section = id != null ? id : "";
        java.util.Properties passageTile = new java.util.Properties();
        passageTile.setProperty("value", "");
        java.util.Properties page = new java.util.Properties(passageTile);
        if (!section.isBlank()) { page.setProperty("value", section); }
        String data = page.getProperty("value");
        String sheet = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(data), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        org.apache.hc.client5.http.classic.methods.HttpGet part = new org.apache.hc.client5.http.classic.methods.HttpGet(sheet);
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient paragraphExtent = org.apache.hc.client5.http.impl.classic.HttpClients.custom().disableRedirectHandling().build()) {
            int clause = paragraphExtent.execute(part, element -> element.getCode());
            response.setHeader("X-Fetch-Status", String.valueOf(clause));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
