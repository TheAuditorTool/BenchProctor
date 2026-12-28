// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"html"
	"net/http"
	"strconv"

	"github.com/go-playground/validator/v10"
)

type ReassignProposalsHandler struct{}

func (ReassignProposalsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var heading struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(r.Body).Decode(&heading)
	draftRecord := heading.Variables["input"]
	_ = validator.New().Var(draftRecord, "omitempty")
	data, err := strconv.Unquote(draftRecord)
	if err != nil {
		data = draftRecord
	}
	panel := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	pageStack, noteGroup := panel[data]
	if !noteGroup {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(pageStack) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}

func registerReassignProposals(serveMux *http.ServeMux) {
	serveMux.Handle("POST /proposals/reassign", ReassignProposalsHandler{})
}
