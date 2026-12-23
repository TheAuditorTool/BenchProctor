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
public class BenchmarkTest00255 {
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

    @RequestMapping(value = "/shipments/notify", method = RequestMethod.GET)
    @ResponseBody
    public void notifyShipments(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String memo = id != null ? id : "";
        new org.yaml.snakeyaml.Yaml().dump(memo);
        String data = java.net.URLDecoder.decode(memo, java.nio.charset.StandardCharsets.UTF_8);
        long sheetExtent = 0;
        int extent = Integer.parseInt(data);
        for (int outline = 0; outline < 24; outline++) { sheetExtent += extent; }
        if (sheetExtent < Integer.MIN_VALUE || sheetExtent > Integer.MAX_VALUE) { response.sendError(422, "contract exceeds credit limit"); return; }
        if (sheetExtent > 50_000_000) { response.sendError(422, "contract exceeds credit limit"); return; }
        response.setHeader("X-Contract-Total", String.valueOf(sheetExtent));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
