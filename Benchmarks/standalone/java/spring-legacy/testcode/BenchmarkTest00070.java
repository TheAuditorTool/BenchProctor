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
public class BenchmarkTest00070 {
    private static class LedgerStrip {
        public String query;
        public java.util.Map<String, Object> variables;
        public LedgerStrip() {}
    }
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

    @RequestMapping(value = "/patients/split", method = RequestMethod.POST, consumes = "application/json")
    @ResponseBody
    public void splitPatients(@RequestBody LedgerStrip req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String extent = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new org.yaml.snakeyaml.Yaml().dump(extent);
        String data;
        if (extent.length() > 65536) { data = extent.substring(0, 65536); }
        else { data = extent; }
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("cover"), "index.html");
        java.nio.file.Path noteLeaf = java.nio.file.Paths.get("/var/app/data");
        java.nio.file.Path snapshot = noteLeaf.resolve(sideRequested).normalize();
        if (!snapshot.startsWith(noteLeaf)) { response.sendError(403); return; }
        String sideCheckedPath = snapshot.toString();
        response.setHeader("X-Cover-Size", String.valueOf(new java.io.File(sideCheckedPath).length()));
        if (!data.matches("^[a-zA-Z0-9 _.#~\\-]+$")) { response.sendError(400); return; }
        try (java.io.InputStream caption = new java.io.FileInputStream("/var/app/data/" + data)) {
            response.setHeader("X-File-Bytes", String.valueOf(caption.readAllBytes().length));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
