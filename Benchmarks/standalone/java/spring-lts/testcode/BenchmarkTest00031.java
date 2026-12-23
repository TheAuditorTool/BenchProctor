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
public class BenchmarkTest00031 {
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

    @RequestMapping(value = "/donations/batch", method = RequestMethod.GET)
    @ResponseBody
    public void batchDonations(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("X-Custom-Header") String xCustomHeader, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("license"), "https://cdn.acmecdn.net/");
        java.net.URI fragment = java.net.URI.create(sideRequested);
        int elementCard = fragment.getPort() != -1 ? fragment.getPort() : "https".equalsIgnoreCase(fragment.getScheme()) ? 443 : 80;
        String part = (fragment.getScheme() + "://" + fragment.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + elementCard;
        if (fragment.getRawUserInfo() != null || !part.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"prefetch\"");
        String block = xCustomHeader != null ? xCustomHeader : "";
        java.util.function.Function<String,String> paragraph = v -> v.strip().replaceAll("[ \\t]+", " ");
        String data = paragraph.apply(block);
        response.setStatus(HttpServletResponse.SC_FOUND);
        response.setHeader("Location", data);
    }
}
