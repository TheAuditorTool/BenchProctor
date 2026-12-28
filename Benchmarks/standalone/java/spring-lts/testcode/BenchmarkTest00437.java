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
public class BenchmarkTest00437 {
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

    @RequestMapping(value = "/devices/approve", method = RequestMethod.POST, consumes = "text/plain")
    @ResponseBody
    public void approveDevices(@jakarta.validation.constraints.Size(max = 4096) @RequestBody String rawBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("license");
        if (sideRequested != null) {
            java.util.Map<String, String> content = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
            String sideTargetUrl = content.get(sideRequested);
            if (sideTargetUrl == null) { response.sendError(400, "unknown destination"); return; }
            response.addHeader("Link", "<" + sideTargetUrl + ">; rel=\"related\"");
        }
        String titleCard = rawBody != null ? rawBody : "";
        new org.yaml.snakeyaml.Yaml().dump(titleCard);
        java.util.function.Function<String,String> panel = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = panel.apply(titleCard);
        String clause = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(data), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        org.apache.hc.client5.http.classic.methods.HttpGet page = new org.apache.hc.client5.http.classic.methods.HttpGet(clause);
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient titleRecord = org.apache.hc.client5.http.impl.classic.HttpClients.custom().disableRedirectHandling().build()) {
            int section = titleRecord.execute(page, extentStack -> extentStack.getCode());
            response.setHeader("X-Fetch-Status", String.valueOf(section));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
