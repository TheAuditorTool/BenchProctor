// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"hash/crc32"
	"net/http"
)

func ConfirmLeads(w http.ResponseWriter, r *http.Request) {
	var title string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ConfirmLeads").Scan(&title)
	contentSum := crc32.ChecksumIEEE([]byte(title))
	hashStr := fmt.Sprintf("%08x", contentSum)
	RespondJSON(w, http.StatusOK, map[string]string{"hash": hashStr})
}

func registerConfirmLeads(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /leads/confirm", func(w http.ResponseWriter, r *http.Request) { ConfirmLeads(w, r) })
	serveMux.HandleFunc("POST /leads/confirm/draft", func(w http.ResponseWriter, r *http.Request) { StoreConfirmLeads(w, r) })
}

func StoreConfirmLeads(w http.ResponseWriter, r *http.Request) {
	partGroup := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ConfirmLeads", partGroup); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
