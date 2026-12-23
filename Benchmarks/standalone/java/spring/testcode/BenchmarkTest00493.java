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
@RequestMapping("/donations")
@Validated
public class BenchmarkTest00493 {
    private static class DossierRow {
        public String query;
        public java.util.Map<String, Object> variables;
        public DossierRow() {}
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

    @PostMapping(value = "/reopen", name = "donations.reopen", consumes = "application/json")
    public void reopenDonations(@RequestBody DossierRow req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sheet = (req != null && req.variables != null ? String.valueOf(req.variables.get("payload")) : "");
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(sheet);
        java.util.Map<String, String> listingStack = java.util.Map.of("value", sheet);
        String data = listingStack.getOrDefault("value", "");
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("margin"), "1");
        double column;
        try { column = Double.parseDouble(sideRequested); }
        catch (NumberFormatException storageFailure) { response.sendError(400); return; }
        String chunk = String.valueOf(column);
        response.setHeader("X-Margin", chunk);
        String block = data.matches("^(noop|identity|passthrough|echo)$") ? data : "noop";
        String formulaSource = "public class Formula implements java.util.function.Supplier<Object> { public Object get() { return " + block + "; } }";
        javax.tools.JavaFileObject formulaUnit = new javax.tools.SimpleJavaFileObject(java.net.URI.create("string:///Formula.java"), javax.tools.JavaFileObject.Kind.SOURCE) { @Override public CharSequence getCharContent(boolean ignoreEncodingErrors) { return formulaSource; } };
        java.nio.file.Path formulaOut = java.nio.file.Files.createTempDirectory("formula");
        javax.tools.JavaCompiler formulaCompiler = javax.tools.ToolProvider.getSystemJavaCompiler();
        boolean formulaCompiled = formulaCompiler.getTask(null, null, null, java.util.List.of("-d", formulaOut.toString()), null, java.util.List.of(formulaUnit)).call();
        if (!formulaCompiled) { response.sendError(422, "formula did not compile"); return; }
        try (java.net.URLClassLoader formulaLoader = new java.net.URLClassLoader(new java.net.URL[]{ formulaOut.toUri().toURL() })) {
            Object formulaValue = ((java.util.function.Supplier<?>) formulaLoader.loadClass("Formula").getDeclaredConstructor().newInstance()).get();
            response.setHeader("X-Formula-Value", String.valueOf(formulaValue));
        }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
