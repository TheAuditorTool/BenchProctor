// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
)

func RateTrips(w http.ResponseWriter, r *http.Request) {
	var item string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:RateTrips").Scan(&item)
	var clauseSlip bytes.Buffer
	clauseSlip.WriteString(item)
	data := clauseSlip.String()
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func StoreRateTrips(w http.ResponseWriter, r *http.Request) {
	memo := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:RateTrips", memo); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
