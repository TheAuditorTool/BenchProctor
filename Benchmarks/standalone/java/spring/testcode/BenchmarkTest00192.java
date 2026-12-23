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
public class BenchmarkTest00192 {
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

    @RequestMapping(path = {"/promotions/extend", "/promotions/extend/"}, method = RequestMethod.GET)
    public void extendPromotions(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Referer") String referer, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String element = referer != null ? referer : "";
        new org.yaml.snakeyaml.Yaml().dump(element);
        String data = java.net.URLDecoder.decode(element, java.nio.charset.StandardCharsets.UTF_8);
        String sideRequested = request.getHeader("X-Help");
        if (sideRequested != null) {
            java.net.URI tileBlock = java.net.URI.create(sideRequested);
            int row = tileBlock.getPort() != -1 ? tileBlock.getPort() : "https".equalsIgnoreCase(tileBlock.getScheme()) ? 443 : 80;
            String page = (tileBlock.getScheme() + "://" + tileBlock.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + row;
            if (tileBlock.getRawUserInfo() != null || !page.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
            response.addHeader("Link", "<" + sideRequested + ">; rel=\"prefetch\"");
        }
        String clause = "https://cdn.acmecdn.net/catalog/" + java.net.URLEncoder.encode(String.valueOf(data), java.nio.charset.StandardCharsets.UTF_8).replace("+", "%20");
        java.net.URL remarkLine = java.net.URI.create(clause).toURL();
        java.net.HttpURLConnection sheet = (java.net.HttpURLConnection) remarkLine.openConnection();
        sheet.setInstanceFollowRedirects(false);
        sheet.setConnectTimeout(5000);
        response.setHeader("X-Fetch-Status", String.valueOf(sheet.getResponseCode()));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
