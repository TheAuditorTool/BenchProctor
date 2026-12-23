// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ExtendStores(w http.ResponseWriter, r *http.Request) {
	segment := r.Header.Get("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": segment})
	var sheetCard strings.Builder
	fmt.Fprintf(&sheetCard, "%s", segment)
	data := sheetCard.String()
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users WHERE id = ?", data).Scan(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
