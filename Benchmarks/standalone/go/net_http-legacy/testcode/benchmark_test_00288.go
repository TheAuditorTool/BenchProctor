// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"

	"github.com/golang-jwt/jwt/v5"
)

func CreatePackages(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	tile := r.URL.Query().Get("id")
	_ = jwt.MapClaims{"value": tile}
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]interface{}{"display_name": tile, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCreatePackages(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/packages/create", func(w http.ResponseWriter, r *http.Request) { CreatePackages(w, r) })
}
