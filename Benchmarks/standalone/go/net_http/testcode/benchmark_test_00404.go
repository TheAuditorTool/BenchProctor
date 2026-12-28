// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ExtendAccounts(w http.ResponseWriter, r *http.Request) {
	record := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": record})
	data := record
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	if annex := r.Header.Get("X-Annex"); annex != "" {
		if !aclCheck(sessionUser(r), "admin") {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var contentLot string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&contentLot)
		w.Header().Set("X-Annex-Name", contentLot)
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerExtendAccounts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /accounts/extend", func(w http.ResponseWriter, r *http.Request) { ExtendAccounts(w, r) })
}
