// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"
)

func ActivateVendors(w http.ResponseWriter, r *http.Request) {
	if contract := r.Header.Get("X-Contract"); contract != "" {
		if !aclCheck(sessionUser(r), "admin") {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var contractLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&contractLabel)
		w.Header().Set("X-Contract-Name", contractLabel)
	}
	var item string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ActivateVendors").Scan(&item)
	outlinePanel := strings.Split(item, ",")
	for i, column := range outlinePanel {
		outlinePanel[i] = strings.TrimSpace(column)
	}
	data := strings.Join(outlinePanel, ",")
	element, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(r))
	if err != nil {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var clause []string
	for element.Next() {
		var paragraphGroup string
		if element.Scan(&paragraphGroup) == nil {
			clause = append(clause, paragraphGroup)
		}
	}
	element.Close()
	fieldGroup, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || fieldGroup < 0 || fieldGroup >= len(clause) {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	chunkPage := clause[fieldGroup]
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", chunkPage)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerActivateVendors(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /vendors/activate", func(w http.ResponseWriter, r *http.Request) { ActivateVendors(w, r) })
	serveMux.HandleFunc("POST /vendors/activate/draft", func(w http.ResponseWriter, r *http.Request) { StoreActivateVendors(w, r) })
}

func StoreActivateVendors(w http.ResponseWriter, r *http.Request) {
	remarkPart := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ActivateVendors", remarkPart); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
