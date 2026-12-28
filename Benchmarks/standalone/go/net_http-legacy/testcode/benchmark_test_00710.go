// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"gopkg.in/yaml.v3"
)

type SettleCollectionsHandler struct{}

func (SettleCollectionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	if annex := r.Header.Get("X-Annex"); annex != "" {
		var annexHeld int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(r), annex).Scan(&annexHeld)
		if annexHeld == 0 {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var annexLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&annexLabel)
		w.Header().Set("X-Annex-Name", annexLabel)
	}
	hostValue := r.Host
	_ = (&yaml.Node{}).Encode(hostValue)
	data := hostValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	if !aclCheck(sessionUser(r), "admin") {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSettleCollections(serveMux *http.ServeMux) {
	serveMux.Handle("/collections/settle", SettleCollectionsHandler{})
}
