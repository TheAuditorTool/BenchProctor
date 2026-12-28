// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"
)

func ApproveCategories(w http.ResponseWriter, r *http.Request) {
	var extent string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ApproveCategories").Scan(&extent)
	var noticePiece strings.Builder
	fmt.Fprintf(&noticePiece, "%s", extent)
	data := noticePiece.String()
	channel := r.URL.Query().Get("channel")
	if channel == "" {
		channel = "retail"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	http.SetCookie(w, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func StoreApproveCategories(w http.ResponseWriter, r *http.Request) {
	item := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ApproveCategories", item); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
