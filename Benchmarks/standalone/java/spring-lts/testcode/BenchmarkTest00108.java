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
public class BenchmarkTest00108 {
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

    @RequestMapping(value = "/allocations/schedule", method = RequestMethod.POST)
    @ResponseBody
    public void scheduleAllocations(@jakarta.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String segment = field != null ? field : "";
        new org.yaml.snakeyaml.Yaml().dump(segment);
        StringBuilder topicUnit = new StringBuilder();
        topicUnit.append(segment);
        String data = topicUnit.toString();
        int chunkCount = Integer.parseInt(data);
        int title;
        try { title = Math.multiplyExact(chunkCount, 64); }
        catch (ArithmeticException loadError) { response.sendError(422, "spool too large"); return; }
        byte[] spoolBuffer = new byte[title];
        response.setHeader("X-Spool-Bytes", String.valueOf(spoolBuffer.length));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
