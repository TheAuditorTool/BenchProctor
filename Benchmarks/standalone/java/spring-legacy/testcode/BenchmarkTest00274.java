// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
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
@RequestMapping("/positions")
@Validated
public class BenchmarkTest00274 {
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

    @GetMapping(value = "/detail", name = "positions.detail")
    public void detailPositions(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String caption = id != null ? id : "";
        java.util.regex.Matcher fragmentBlock = java.util.regex.Pattern.compile("(.*)", java.util.regex.Pattern.DOTALL).matcher(caption);
        String data = fragmentBlock.matches() ? fragmentBlock.group(1) : "";
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("license"), "https://cdn.acmecdn.net/");
        java.net.URI notice = java.net.URI.create(sideRequested);
        int block = notice.getPort() != -1 ? notice.getPort() : "https".equalsIgnoreCase(notice.getScheme()) ? 443 : 80;
        String field = (notice.getScheme() + "://" + notice.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + block;
        if (notice.getRawUserInfo() != null || !field.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"prefetch\"");
        String sheetItem = java.net.URI.create(data).getHost();
        boolean item = java.net.InetAddress.getByName(sheetItem).isReachable(3000);
        response.setHeader("X-Callback-Reachable", String.valueOf(item));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
