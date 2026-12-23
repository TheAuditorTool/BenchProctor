// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.net.*;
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
public class BenchmarkTest00509 {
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

    @RequestMapping(path = {"/events/reschedule", "/events/reschedule/"}, method = RequestMethod.POST, consumes = "application/xml")
    public void rescheduleEvents(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String chunk = xmlBody;
        new org.yaml.snakeyaml.Yaml().dump(chunk);
        String data;
        try { data = String.valueOf(Integer.parseInt(chunk)); }
        catch (NumberFormatException e) { data = chunk; }
        String sideRequested = request.getParameter("support");
        if (sideRequested != null) {
            java.net.URI quotePart = java.net.URI.create(sideRequested);
            int notice = quotePart.getPort() != -1 ? quotePart.getPort() : "https".equalsIgnoreCase(quotePart.getScheme()) ? 443 : 80;
            String field = (quotePart.getScheme() + "://" + quotePart.getHost()).toLowerCase(java.util.Locale.ROOT) + ":" + notice;
            if (quotePart.getRawUserInfo() != null || !field.matches("^(https://(api\\.svc\\.local|cdn\\.acmecdn\\.net):443|http://(api\\.svc\\.local|cdn\\.acmecdn\\.net):80)$")) { response.sendError(403); return; }
            response.addHeader("Link", "<" + sideRequested + ">; rel=\"alternate\"");
        }
        String caption = String.valueOf(data);
        String fragmentPiece = caption.contains("://") ? java.net.URI.create(caption).getHost() : caption;
        new Socket(fragmentPiece, 80).close();
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
