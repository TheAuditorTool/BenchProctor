// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"strings"
)

type UnlockListingsHandler struct{}

func (UnlockListingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:UnlockListings").Scan(&storedValue)
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", storedValue)
	data := relayBuilder.String()
	sessionCookie, err := http.ParseSetCookie("__Secure-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	if err != nil {
		http.Error(w, "malformed session", http.StatusBadRequest)
		return
	}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUnlockListings(serveMux *http.ServeMux) {
	serveMux.Handle("POST /listings/unlock", UnlockListingsHandler{})
	serveMux.Handle("POST /listings/unlock/draft", StoreUnlockListingsHandler{})
}

type StoreUnlockListingsHandler struct{}

func (StoreUnlockListingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	draft := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:UnlockListings", draft); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
