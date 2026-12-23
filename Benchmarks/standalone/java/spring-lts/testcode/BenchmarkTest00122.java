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

@RestController
@Validated
public class BenchmarkTest00122 {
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

    @RequestMapping(path = {"/channels/reconcile", "/channels/reconcile/"}, method = RequestMethod.POST, consumes = "multipart/form-data")
    public void reconcileChannels(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String heading = multipartField != null ? multipartField : "";
        new org.yaml.snakeyaml.Yaml().dump(heading);
        String data = java.util.Arrays.stream(heading.split(",", -1)).map(String::trim).collect(java.util.stream.Collectors.joining(","));
        String sideRequested = request.getHeader("X-Scale");
        if (sideRequested != null) {
            double noticeBatch;
            try { noticeBatch = Double.parseDouble(sideRequested); }
            catch (NumberFormatException handlerFault) { response.sendError(400); return; }
            String notice = String.valueOf(noticeBatch);
            response.setHeader("X-Scale", notice);
        }
        record ChronicleRecord(@jakarta.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.\\-]+$") String item) {}
        jakarta.validation.Validator field = jakarta.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!field.validate(new ChronicleRecord(data)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        request.getSession().setAttribute("displayName", data);
        String detailGroup = String.valueOf(request.getSession().getAttribute("displayName"));
        response.getWriter().print("{\"greetingLength\":" + detailGroup.length() + "}");
    }
}
