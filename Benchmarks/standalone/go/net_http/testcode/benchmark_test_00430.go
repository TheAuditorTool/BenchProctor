// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
)

func LockWishlists(w http.ResponseWriter, r *http.Request) {
	var sentence string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:LockWishlists").Scan(&sentence)
	var draftField bytes.Buffer
	draftField.WriteString(sentence)
	data := draftField.String()
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.Secure = true
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func StoreLockWishlists(w http.ResponseWriter, r *http.Request) {
	extent := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:LockWishlists", extent); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
