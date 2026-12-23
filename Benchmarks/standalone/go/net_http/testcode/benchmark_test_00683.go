// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"regexp"
	"strings"
)

type ActivateStoresHandler struct{}

func (ActivateStoresHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var row string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ActivateStores").Scan(&row)
	data, _ := strings.CutPrefix(row, "\ufeff")
	stripItem := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !stripItem.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerActivateStores(serveMux *http.ServeMux) {
	serveMux.Handle("POST /stores/activate", ActivateStoresHandler{})
	serveMux.Handle("POST /stores/activate/draft", StoreActivateStoresHandler{})
}

type StoreActivateStoresHandler struct{}

func (StoreActivateStoresHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	topic := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ActivateStores", topic); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
