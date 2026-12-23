// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"strings"
)

func FinalizeParcels(w http.ResponseWriter, r *http.Request) {
	var row string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:FinalizeParcels").Scan(&row)
	data, _ := strings.CutPrefix(row, "\ufeff")
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerFinalizeParcels(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /parcels/finalize", func(w http.ResponseWriter, r *http.Request) { FinalizeParcels(w, r) })
	serveMux.HandleFunc("POST /parcels/finalize/draft", func(w http.ResponseWriter, r *http.Request) { StoreFinalizeParcels(w, r) })
}

func StoreFinalizeParcels(w http.ResponseWriter, r *http.Request) {
	itemLeaf := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:FinalizeParcels", itemLeaf); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
