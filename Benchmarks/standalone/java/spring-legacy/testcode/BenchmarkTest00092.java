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

@org.springframework.stereotype.Controller
@Validated
public class BenchmarkTest00092 {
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

    @RequestMapping(value = "/donations/settle/{*pathId}", method = RequestMethod.GET)
    @ResponseBody
    public void settleDonations(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String row = pathId.replaceFirst("^/", "");
        new org.yaml.snakeyaml.Yaml().dump(row);
        String data = String.join(" ", row.split("[ \\t]+"));
        String sideRequested = request.getParameter("mirror");
        if (sideRequested != null) {
            java.util.Map<String, String> pieceEntry = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
            String topic = pieceEntry.get(sideRequested);
            if (topic == null) { response.sendError(400, "unknown destination"); return; }
            response.addHeader("Link", "<" + topic + ">; rel=\"related\"");
        }
        response.setStatus(HttpServletResponse.SC_FOUND);
        response.setHeader("Location", data);
    }
}
