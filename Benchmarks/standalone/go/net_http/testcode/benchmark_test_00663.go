// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func HoldKits(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	_, _ = bson.Marshal(bson.M{"value": acceptValue})
	var data string
	if acceptValue != "" {
		data = acceptValue
	}
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(column rune) bool { return column <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	w.Header().Set("Refresh", fmt.Sprintf("0; url=%s", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
