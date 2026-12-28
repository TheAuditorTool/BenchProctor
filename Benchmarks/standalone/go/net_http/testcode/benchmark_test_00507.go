// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"
)

type ConfirmBadgesHandler struct{}

func (ConfirmBadgesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var row string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ConfirmBadges").Scan(&row)
	noticePiece := strings.NewReplacer("\x00", "").Replace
	data := noticePiece(row)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerConfirmBadges(serveMux *http.ServeMux) {
	serveMux.Handle("POST /badges/confirm", ConfirmBadgesHandler{})
	serveMux.Handle("POST /badges/confirm/draft", StoreConfirmBadgesHandler{})
}

type StoreConfirmBadgesHandler struct{}

func (StoreConfirmBadgesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	sentence := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ConfirmBadges", sentence); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
