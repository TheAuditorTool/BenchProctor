// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"
)

func ExtendTeams(w http.ResponseWriter, r *http.Request) {
	var item string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ExtendTeams").Scan(&item)
	var portionCard strings.Builder
	fmt.Fprintf(&portionCard, "%s", item)
	data := portionCard.String()
	channel := r.URL.Query().Get("channel")
	if channel == "" {
		channel = "retail"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	http.SetCookie(w, &http.Cookie{Name: "__Secure-session", Value: data, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func StoreExtendTeams(w http.ResponseWriter, r *http.Request) {
	memo := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ExtendTeams", memo); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
