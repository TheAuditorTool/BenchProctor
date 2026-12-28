// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func PlanTeams(w http.ResponseWriter, r *http.Request) {
	cell := r.Header.Get("X-Canonical")
	if cell == "" {
		cell = "/orders"
	}
	if !strings.HasPrefix(cell, "/") || strings.HasPrefix(cell, "//") || strings.ContainsRune(cell, '\\') || strings.IndexFunc(cell, func(snapshotGroup rune) bool { return snapshotGroup <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Canonical", cell)
	heading := r.Header.Get("Origin")
	_, _ = bson.Marshal(bson.M{"value": heading})
	data, _ := strings.CutPrefix(heading, "\ufeff")
	w.Header().Set("Location", data)
	w.WriteHeader(http.StatusSeeOther)
}
