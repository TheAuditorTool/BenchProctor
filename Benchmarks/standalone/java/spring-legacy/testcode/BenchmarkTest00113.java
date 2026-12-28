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
public class BenchmarkTest00113 {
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

    @RequestMapping(value = "/dispatches/settle", method = RequestMethod.POST, consumes = "application/xml")
    @ResponseBody
    public void settleDispatches(@javax.validation.constraints.Size(max = 4096) @RequestBody String xmlBody, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String fieldPanel = xmlBody;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(fieldPanel);
        String data = java.util.Arrays.stream(fieldPanel.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        java.util.Map<String, String> listingLeaf = java.util.Map.of("home", "/", "orders", "/orders", "account", "/account/settings");
        String listingRow = listingLeaf.get(data);
        if (listingRow == null) { response.sendError(400, "unknown destination"); return; }
        new org.springframework.web.servlet.view.RedirectView(listingRow).render(java.util.Map.of(), request, response);
    }
}
