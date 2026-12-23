// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func SettleBids(w http.ResponseWriter, r *http.Request) {
	if annex := r.Header.Get("X-Annex"); annex != "" {
		var section int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(r), annex).Scan(&section)
		if section == 0 {
			http.Error(w, "forbidden", http.StatusForbidden)
			return
		}
		var annexLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&annexLabel)
		w.Header().Set("X-Annex-Name", annexLabel)
	}
	rowPanel := r.Header.Get("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": rowPanel})
	data, _ := strings.CutPrefix(rowPanel, "\ufeff")
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	type document struct{ ID int }
	if err := gormDB.Where("owner = ?", sessionUser(r)).Delete(&document{}, recordID).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSettleBids(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /bids/settle", func(w http.ResponseWriter, r *http.Request) { SettleBids(w, r) })
}
