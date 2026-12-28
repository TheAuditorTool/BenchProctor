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
@RequestMapping("/fulfillments")
@Validated
public class BenchmarkTest00137 {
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

    @PostMapping(value = "/reserve", name = "fulfillments.reserve", consumes = "multipart/form-data")
    public void reserveFulfillments(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String fragment = multipartField != null ? multipartField : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(fragment);
        String data = String.format("%.65536s", fragment);
        String sideRequested = request.getParameter("support");
        if (sideRequested != null) {
            java.net.URI sentenceTile = java.net.URI.create(sideRequested);
            int posting = sentenceTile.getPort() != -1 ? sentenceTile.getPort() : "https".equalsIgnoreCase(sentenceTile.getScheme()) ? 443 : 80;
            String page = (sentenceTile.getScheme() + "://" + sentenceTile.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + posting;
            if (sentenceTile.getRawUserInfo() != null || !page.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
            response.addHeader("Link", "<" + sideRequested + ">; rel=\"prefetch\"");
        }
        java.util.Map<String, String> section = java.util.Map.of("status", "https://api.svc.local/status", "catalog", "https://cdn.acmecdn.net/catalog");
        String postingLot = section.get(data);
        if (postingLot == null) { response.sendError(400, "unknown destination"); return; }
        String clause = java.net.URI.create(postingLot).getHost();
        boolean detailCard = java.net.InetAddress.getByName(clause).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(detailCard));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
