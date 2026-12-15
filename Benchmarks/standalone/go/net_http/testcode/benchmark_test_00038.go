// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"

	"github.com/go-playground/validator/v10"
)

func MergeReceipts(w http.ResponseWriter, r *http.Request) {
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_ = validator.New().Var(cookieValue, "omitempty")
	data, _ := url.QueryUnescape(cookieValue)
	lookupStmt, err := DB.Prepare("SELECT id, name FROM users WHERE name = '" + data + "'")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer lookupStmt.Close()
	rows, err := lookupStmt.Query()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerMergeReceipts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /receipts/merge", func(w http.ResponseWriter, r *http.Request) { MergeReceipts(w, r) })
}
