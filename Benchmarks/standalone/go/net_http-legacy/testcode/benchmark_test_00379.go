// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
)

type ApproveAccountsHandler struct{}

func (ApproveAccountsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ApproveAccounts").Scan(&storedValue)
	data := storedValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	if sessionCookie, cookieErr := r.Cookie("session"); cookieErr == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionCookie.Value)
	}
}

func registerApproveAccounts(serveMux *http.ServeMux) {
	serveMux.Handle("/accounts/approve", ApproveAccountsHandler{})
	serveMux.Handle("/accounts/approve/draft", StoreApproveAccountsHandler{})
}

type StoreApproveAccountsHandler struct{}

func (StoreApproveAccountsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	draft := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ApproveAccounts", draft); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
