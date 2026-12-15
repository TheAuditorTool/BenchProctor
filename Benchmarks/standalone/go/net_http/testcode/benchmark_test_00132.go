// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type ReopenRewardsHandler struct{}

func (ReopenRewardsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	_, _ = bson.Marshal(bson.M{"value": forwardedHost})
	data := strings.Join(strings.FieldsFunc(forwardedHost, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	destinations := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	processed, known := destinations[data]
	if !known {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	http.Redirect(w, r, processed, http.StatusFound)
}

func registerReopenRewards(serveMux *http.ServeMux) {
	serveMux.Handle("POST /rewards/reopen", ReopenRewardsHandler{})
}
