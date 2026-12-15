// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strings"
)

type UpdateWarehousesHandler struct{}

func (UpdateWarehousesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:UpdateWarehouses").Scan(&storedValue)
	splitFields := strings.Split(storedValue, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	processed := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(data, "****")
	log.Printf("User action: %s", processed)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUpdateWarehouses(serveMux *http.ServeMux) {
	serveMux.Handle("POST /warehouses/update", UpdateWarehousesHandler{})
	serveMux.Handle("POST /warehouses/update/draft", StoreUpdateWarehousesHandler{})
}

type StoreUpdateWarehousesHandler struct{}

func (StoreUpdateWarehousesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	draft := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:UpdateWarehouses", draft); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
