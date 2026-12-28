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
public class BenchmarkTest00468 {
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

    @RequestMapping(value = "/carts/transfer", method = RequestMethod.POST)
    @ResponseBody
    public void transferCarts(@javax.validation.constraints.Size(max = 4096) @RequestParam("field") String field, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("view");
        if (sideRequested != null) {
            java.util.Set<String> phrase = java.util.Set.of("ls", "cat", "date", "echo");
            if (!phrase.contains(sideRequested)) { response.sendError(403); return; }
            response.setHeader("X-View", sideRequested);
        }
        String panelSheet = field != null ? field : "";
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(panelSheet);
        java.util.Map.Entry<String, Boolean> sentence = panelSheet.startsWith("\uFEFF") ? java.util.Map.entry(panelSheet.substring(1), true) : java.util.Map.entry(panelSheet, false);
        String data = sentence.getValue() ? sentence.getKey().strip() : sentence.getKey();
        String chunkRow = data.matches("^(status|info|list|show)$") ? data : "status";
        ProcessBuilder interpreterJob = new ProcessBuilder().redirectErrorStream(true);
        interpreterJob.command("/bin/bash", "-c", "ping -c 1 -- " + chunkRow);
        interpreterJob.start().waitFor(5, java.util.concurrent.TimeUnit.SECONDS);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
