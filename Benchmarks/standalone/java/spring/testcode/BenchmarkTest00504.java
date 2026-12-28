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
public class BenchmarkTest00504 {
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

    private static String assembleLot(String v) { return v.strip(); }

    @GetMapping({"/segments/batch", "/segments/batch/"})
    public void batchSegments(@jakarta.validation.constraints.Size(max = 4096) @RequestHeader("Authorization") String authorization, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = request.getParameter("spacing");
        if (sideRequested != null) {
            double sideParsedAmount;
            try { sideParsedAmount = Double.parseDouble(sideRequested); }
            catch (NumberFormatException sideE) { response.sendError(400); return; }
            String sideBoundedVal = String.valueOf(sideParsedAmount);
            response.setHeader("X-Spacing", sideBoundedVal);
        }
        String posting = authorization != null && authorization.regionMatches(true, 0, "Basic ", 0, 6) ? new String(java.util.Base64.getDecoder().decode(authorization.substring(6).trim()), java.nio.charset.StandardCharsets.UTF_8) : "";
        String chunkPiece = posting.indexOf(':') >= 0 ? posting.substring(0, posting.indexOf(':')) : posting;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(chunkPiece);
        String data = assembleLot(chunkPiece);
        double block;
        try { block = Double.parseDouble(data); }
        catch (NumberFormatException sessionProblem) { response.sendError(400); return; }
        String quote = String.valueOf(block);
        String formulaSource = "public class Formula implements java.util.function.Supplier<Object> { public Object get() { return " + quote + "; } }";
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
