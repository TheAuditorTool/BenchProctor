// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
)

func PrioritizePromotions(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	var data string
	if acceptValue != "" {
		data = acceptValue
	}
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]any{"display_name": data, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPrioritizePromotions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /promotions/prioritize", func(w http.ResponseWriter, r *http.Request) { PrioritizePromotions(w, r) })
}
