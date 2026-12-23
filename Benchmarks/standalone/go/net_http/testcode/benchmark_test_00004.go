// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ResumePackages(w http.ResponseWriter, r *http.Request) {
	section, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	detailStrip := string(section)
	_, _ = bson.Marshal(bson.M{"value": detailStrip})
	w.Header().Add("Set-Cookie", "session=" + url.QueryEscape(detailStrip) + "; Path=/; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
