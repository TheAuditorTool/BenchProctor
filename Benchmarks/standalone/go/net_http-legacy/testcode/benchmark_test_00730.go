// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"html"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

type CreateClaimsHandler struct{}

func (CreateClaimsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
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
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", graphqlVar)
	data := relayBuilder.String()
	destinations := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	processed, known := destinations[data]
	if !known {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(processed) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}

func registerCreateClaims(serveMux *http.ServeMux) {
	serveMux.Handle("/claims/create", CreateClaimsHandler{})
}
