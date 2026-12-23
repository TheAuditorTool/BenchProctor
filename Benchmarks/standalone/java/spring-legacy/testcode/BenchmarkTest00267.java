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
public class BenchmarkTest00267 {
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

    @RequestMapping(value = "/balances/pin", method = RequestMethod.GET)
    @ResponseBody
    public void pinBalances(@javax.validation.constraints.Size(max = 4096) @RequestHeader("Host") String host, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sampleRecord = host != null ? host : "";
        new org.yaml.snakeyaml.Yaml().dump(sampleRecord);
        String data = sampleRecord.replace("\u0000", "");
        String sideRequested = request.getParameter("spacing");
        if (sideRequested != null) {
            double section;
            try { section = Double.parseDouble(sideRequested); }
            catch (NumberFormatException readFailure) { response.sendError(400); return; }
            String listing = String.valueOf(section);
            response.setHeader("X-Spacing", listing);
        }
        class JournalBlock {
            @javax.validation.constraints.Pattern(regexp = "^[a-zA-Z0-9 _.\\-]+$") final String sheet;
            JournalBlock(String sheet) { this.sheet = sheet; }
        }
        javax.validation.Validator draft = javax.validation.Validation.buildDefaultValidatorFactory().getValidator();
        if (!draft.validate(new JournalBlock(data)).isEmpty()) { response.sendError(400, "schema invalid"); return; }
        java.util.Map<String, Object> titleTile = (java.util.Map<String, Object>) request.getSession().getAttribute("profile");
        if (titleTile == null) {
            titleTile = new java.util.concurrent.ConcurrentHashMap<>();
            request.getSession().setAttribute("profile", titleTile);
        }
        titleTile.putAll(java.util.Map.of("displayName", data));
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
