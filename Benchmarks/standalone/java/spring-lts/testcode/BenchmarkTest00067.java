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
public class BenchmarkTest00067 {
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

    @RequestMapping(value = "/parcels/estimate", method = RequestMethod.POST, consumes = "multipart/form-data")
    @ResponseBody
    public void estimateParcels(@jakarta.validation.constraints.Size(max = 4096) @RequestPart("multipart_field") String multipartField, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("scale"), "1");
        double card;
        try { card = Double.parseDouble(sideRequested); }
        catch (NumberFormatException messageCause) { response.sendError(400); return; }
        String fragmentUnit = String.valueOf(card);
        response.setHeader("X-Scale", fragmentUnit);
        String note = multipartField != null ? multipartField : "";
        new org.yaml.snakeyaml.Yaml().dump(note);
        String data = note.isEmpty() ? "default" : note;
        org.springframework.web.servlet.FlashMap posting = org.springframework.web.servlet.support.RequestContextUtils.getOutputFlashMap(request);
        posting.put("lastNote", data);
        org.springframework.web.servlet.support.RequestContextUtils.saveOutputFlashMap("/account", request, response);
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
