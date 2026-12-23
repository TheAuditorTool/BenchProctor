// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"html"
	"net/http"
	"regexp"
	"strings"

	"github.com/go-playground/validator/v10"
)

type ResumeLoansHandler struct{}

func (ResumeLoansHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	_ = validator.New().Var(graphqlVar, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(graphqlVar)[1]
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(clause rune) bool { return clause <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}

func registerResumeLoans(serveMux *http.ServeMux) {
	serveMux.Handle("/loans/resume", ResumeLoansHandler{})
}
