// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func HoldSuppliers(w http.ResponseWriter, r *http.Request) {
	var summary string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:HoldSuppliers").Scan(&summary)
	phraseSheet := strings.NewReplacer("\x00", "").Replace
	data := phraseSheet(summary)
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerHoldSuppliers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /suppliers/hold", func(w http.ResponseWriter, r *http.Request) { HoldSuppliers(w, r) })
	serveMux.HandleFunc("POST /suppliers/hold/draft", func(w http.ResponseWriter, r *http.Request) { StoreHoldSuppliers(w, r) })
}

func StoreHoldSuppliers(w http.ResponseWriter, r *http.Request) {
	note := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:HoldSuppliers", note); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
