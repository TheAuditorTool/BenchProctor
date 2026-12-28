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
public class BenchmarkTest00294 {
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

    @RequestMapping(value = "/rentals/finalize", method = RequestMethod.POST)
    @ResponseBody
    public void finalizeRentals(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String item = field != null ? field : "";
        new org.yaml.snakeyaml.Yaml().dump(item);
        java.util.Properties excerptPage = new java.util.Properties();
        excerptPage.setProperty("value", "");
        java.util.Properties subject = new java.util.Properties(excerptPage);
        if (!item.isBlank()) { subject.setProperty("value", item); }
        String data = subject.getProperty("value");
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("mirror"), "https://cdn.acmecdn.net/");
        java.net.URI fragment = java.net.URI.create(sideRequested);
        int draft = fragment.getPort() != -1 ? fragment.getPort() : "https".equalsIgnoreCase(fragment.getScheme()) ? 443 : 80;
        String postingRow = (fragment.getScheme() + "://" + fragment.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + draft;
        if (fragment.getRawUserInfo() != null || !postingRow.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
        response.addHeader("Link", "<" + sideRequested + ">; rel=\"related\"");
        response.sendRedirect(data);
    }
}
