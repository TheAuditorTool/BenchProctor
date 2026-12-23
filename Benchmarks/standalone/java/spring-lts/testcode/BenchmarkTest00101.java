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
public class BenchmarkTest00101 {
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

    @RequestMapping(value = "/projects/rate", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void rateProjects(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = multipartField != null ? multipartField : "";
        new org.yaml.snakeyaml.Yaml().dump(heading);
        java.io.StringWriter recordField = new java.io.StringWriter();
        new java.io.PrintWriter(recordField).printf("%s", heading);
        String data = recordField.toString();
        double row;
        try { row = Double.parseDouble(data); }
        catch (NumberFormatException messageFault) { response.sendError(400); return; }
        String notice = String.valueOf(row);
        java.util.Map<String, Object> field = (java.util.Map<String, Object>) request.getSession().getAttribute("profile");
        if (field == null) {
            field = new java.util.concurrent.ConcurrentHashMap<>();
            request.getSession().setAttribute("profile", field);
        }
        field.putAll(java.util.Map.of("displayName", notice));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
