// SPDX-License-Identifier: Apache-2.0
import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import javax.validation.Valid;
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
@Validated
public class BenchmarkTest00185 {
    private static class PortfolioBatch {
        @javax.validation.constraints.NotNull
        public String payload;
        public PortfolioBatch() {}
        public PortfolioBatch(String payload) { this.payload = payload; }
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

    @PostMapping({"/proposals/reserve", "/proposals/reserve/"})
    public void reserveProposals(@Valid @RequestBody PortfolioBatch req, HttpServletRequest request, HttpServletResponse response) throws Exception {
        String sideRequested = java.util.Objects.requireNonNullElse(request.getParameter("tab"), "all");
        String entry = sideRequested.matches("^(admin|user|guest|service)$") ? sideRequested : "admin";
        response.setHeader("X-Tab", entry);
        String phraseSlip = req.payload;
        new com.fasterxml.jackson.databind.ObjectMapper().valueToTree(phraseSlip);
        String data = String.join(" ", phraseSlip.split("[ \\t]+"));
        StringBuilder page = new StringBuilder();
        for (char clause : data.toCharArray()) {
            if (",+\"\\<>;=# ".indexOf(clause) >= 0) page.append(String.format("\\%02x", (int) clause));
            else page.append(clause);
        }
        String chunk = page.toString();
        java.util.Hashtable<String,String> env = new java.util.Hashtable<>();
        env.put(javax.naming.Context.INITIAL_CONTEXT_FACTORY, "com.sun.jndi.ldap.LdapCtxFactory");
        env.put(javax.naming.Context.PROVIDER_URL, System.getenv().getOrDefault("LDAP_URL", "ldap://directory:1389"));
        javax.naming.directory.DirContext ctx = new javax.naming.directory.InitialDirContext(env);
        try {
            javax.naming.directory.Attributes profileAttrs = ctx.getAttributes("uid=" + chunk + ",ou=people,dc=example,dc=com", new String[]{"cn", "mail"});
            response.setHeader("X-Directory-Attributes", String.valueOf(profileAttrs.size()));
        } finally { ctx.close(); }
        response.setContentType("application/json");
        response.getWriter().print("{\"id\":0}");
    }
}
