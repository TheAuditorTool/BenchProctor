// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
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
public class BenchmarkTest00254 {
    private static class PortfolioBlock {
        @javax.validation.constraints.NotNull
        public String payload;
        public PortfolioBlock() {}
        public PortfolioBlock(String payload) { this.payload = payload; }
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

    @PostMapping({"/partners/create", "/partners/create/"})
    public void createPartners(@Valid @RequestBody PortfolioBlock req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String topic = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(topic);
        java.io.StringWriter textLine = new java.io.StringWriter();
        new java.io.PrintWriter(textLine).printf("%s", topic);
        String data = textLine.toString();
        java.net.URI parsed = java.net.URI.create(data);
        int parsedPort = parsed.getPort() != -1 ? parsed.getPort() : "https".equalsIgnoreCase(parsed.getScheme()) ? 443 : 80;
        String parsedOrigin = (parsed.getScheme() + "://" + parsed.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + parsedPort;
        if (parsed.getRawUserInfo() != null || !parsedOrigin.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
        org.apache.hc.client5.http.classic.methods.HttpGet summary = new org.apache.hc.client5.http.classic.methods.HttpGet(data);
        try (org.apache.hc.client5.http.impl.classic.CloseableHttpClient remark = org.apache.hc.client5.http.impl.classic.HttpClients.custom().disableRedirectHandling().build()) {
            int recordPiece = remark.execute(summary, fieldStack -> fieldStack.getCode());
            response.setHeader("X-Fetch-Status", String.valueOf(recordPiece));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
