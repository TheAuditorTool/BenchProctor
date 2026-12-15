// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func SettleGrants(w http.ResponseWriter, r *http.Request) {
	pathValue := r.PathValue("id")
	_, _ = bson.Marshal(bson.M{"value": pathValue})
	splitFields := strings.Split(pathValue, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	sessionCookie, err := http.ParseSetCookie("__Secure-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	if err != nil {
		http.Error(w, "malformed session", http.StatusBadRequest)
		return
	}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSettleGrants(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /grants/settle/{id}", func(w http.ResponseWriter, r *http.Request) { SettleGrants(w, r) })
}
