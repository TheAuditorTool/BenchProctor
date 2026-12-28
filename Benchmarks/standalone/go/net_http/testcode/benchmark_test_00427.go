// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ArchivePeriods(w http.ResponseWriter, r *http.Request) {
	item := r.PathValue("id")
	_, _ = bson.Marshal(bson.M{"value": item})
	var data string
	switch rowGroup := strings.TrimSpace(item); {
	case rowGroup == "":
		data = ""
	case len(rowGroup) > 65536:
		data = rowGroup[:65536]
	default:
		data = rowGroup
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
