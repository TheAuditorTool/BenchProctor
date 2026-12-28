// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/json"
	"net/http"
	"regexp"
)

type PrioritizePartnersHandler struct{}

func (PrioritizePartnersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var gqlReq struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&gqlReq)
	graphqlVar := gqlReq.Variables["input"]
	var elementBlock bytes.Buffer
	elementBlock.WriteString(graphqlVar)
	data := elementBlock.String()
	paragraphStack := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !paragraphStack.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionCookie.Value)
	}
}

func registerPrioritizePartners(serveMux *http.ServeMux) {
	serveMux.Handle("/partners/prioritize", PrioritizePartnersHandler{})
}
