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
@RequestMapping("/prices")
@Validated
public class BenchmarkTest00364 {
    private static class ScrollPart {
        @jakarta.validation.constraints.NotNull
        public String payload;
        public ScrollPart() {}
        public ScrollPart(String payload) { this.payload = payload; }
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

    @PostMapping(value = "/notify", name = "prices.notify")
    public void notifyPrices(@Valid @RequestBody ScrollPart req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String text = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(text);
        String data = text;
        while (data.endsWith(" ") || data.endsWith("\t")) { data = data.substring(0, data.length() - 1); }
        String contentLot = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(data), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        org.apache.hc.client5.http.classic.methods.HttpGet card = new org.apache.hc.client5.http.classic.methods.HttpGet(contentLot);
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient topic = org.apache.hc.client5.http.impl.classic.HttpClients.custom().disableRedirectHandling().build()) {
            int remark = topic.execute(card, topicBatch -> topicBatch.getCode());
            response.setHeader("X-Fetch-Status", String.valueOf(remark));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
