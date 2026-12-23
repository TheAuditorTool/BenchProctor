// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func NotifyRefunds(w http.ResponseWriter, r *http.Request) {
	segment := r.Header.Get("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": segment})
	var summaryPart strings.Builder
	fmt.Fprintf(&summaryPart, "%s", segment)
	data := summaryPart.String()
	var matched []User
	if err := gormDB.Raw("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matched).Error; err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
