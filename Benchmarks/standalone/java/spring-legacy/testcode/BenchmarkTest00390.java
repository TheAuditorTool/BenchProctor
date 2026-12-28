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
@Validated
public class BenchmarkTest00390 {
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

    @GetMapping({"/campaigns/price/{*pathId}"})
    public void priceCampaigns(@javax.validation.constraints.Size(max = 4096) @PathVariable("pathId") String pathId, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String excerpt = pathId.replaceFirst("^/", "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(excerpt);
        java.util.List<String> fragmentField = new java.util.ArrayList<>();
        for (String topic : excerpt.split(",")) { fragmentField.add(topic.trim()); }
        String data = String.join(",", fragmentField);
        int note = Integer.parseInt(data);
        int caption;
        try { caption = Math.multiplyExact(note, 64); }
        catch (ArithmeticException readFault) { response.sendError(422, "spool too large"); return; }
        byte[] sentenceSlip = new byte[caption];
        response.setHeader("X-Spool-Bytes", String.valueOf(sentenceSlip.length));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
