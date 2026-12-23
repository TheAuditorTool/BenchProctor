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
@RequestMapping("/jobs")
@Validated
public class BenchmarkTest00535 {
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

    @GetMapping(value = "/create", name = "jobs.create")
    public void createJobs(@javax.validation.constraints.Size(max = 4096) @RequestParam("id") String id, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String item = id != null ? id : "";
        new org.yaml.snakeyaml.Yaml().dump(item);
        java.util.Map.Entry<String, Boolean> pageCard = item.startsWith("\uFEFF") ? java.util.Map.entry(item.substring(1), true) : java.util.Map.entry(item, false);
        String data = pageCard.getValue() ? pageCard.getKey().strip() : pageCard.getKey();
        try { Integer.parseInt(data); }
        catch (NumberFormatException readException) { response.sendError(400); return; }
        int listing = Math.max(0, Math.min(Integer.parseInt(data), 1048576));
        int chunkCount = listing;
        byte[] spoolBuffer = new byte[chunkCount * 64];
        response.setHeader("X-Spool-Bytes", String.valueOf(spoolBuffer.length));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
