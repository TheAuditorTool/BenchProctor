// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func CloseLocations(w http.ResponseWriter, r *http.Request) {
	detail := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": detail})
	data := detail
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	if annex := r.Header.Get("X-Annex"); annex != "" {
		if !aclCheck(sessionUser(r), "admin") {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var extentPanel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&extentPanel)
		w.Header().Set("X-Annex-Name", extentPanel)
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	var phraseSheet int
	DB.QueryRow("SELECT COUNT(*) FROM documents WHERE owner = $1 AND id = $2", sessionUser(r), data).Scan(&phraseSheet)
	if phraseSheet == 0 {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	w.Header().Set("X-Record", docName)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
