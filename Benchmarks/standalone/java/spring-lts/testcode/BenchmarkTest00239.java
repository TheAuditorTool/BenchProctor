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
public class BenchmarkTest00239 {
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

    @PostMapping(value = {"/contracts/detail", "/contracts/detail/"}, consumes = "multipart/form-data")
    public void detailContracts(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String content = multipartField != null ? multipartField : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(content);
        String data = String.format("%.65536s", content);
        String sideRequested = request.getParameter("support");
        if (sideRequested != null) {
            java.net.URI snapshotEntry = java.net.URI.create(sideRequested);
            int posting = snapshotEntry.getPort() != -1 ? snapshotEntry.getPort() : "https".equalsIgnoreCase(snapshotEntry.getScheme()) ? 443 : 80;
            String section = (snapshotEntry.getScheme() + "://" + snapshotEntry.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + posting;
            if (snapshotEntry.getRawUserInfo() != null || !section.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
            response.addHeader("Link", "<" + sideRequested + ">; rel=\"prefetch\"");
        }
        String clause = java.net.URI.create(data).getHost();
        boolean snapshotSheet = java.net.InetAddress.getByName(clause).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(snapshotSheet));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
