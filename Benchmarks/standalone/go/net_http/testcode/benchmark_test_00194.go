// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func RestoreTrips(w http.ResponseWriter, r *http.Request) {
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_ = (&yaml.Node{}).Encode(cookieValue)
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(cookieValue)
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]any{"display_name": data, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRestoreTrips(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /trips/restore", func(w http.ResponseWriter, r *http.Request) { RestoreTrips(w, r) })
}
