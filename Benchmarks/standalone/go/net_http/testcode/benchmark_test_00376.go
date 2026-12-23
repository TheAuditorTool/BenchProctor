// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReviewRewards(w http.ResponseWriter, r *http.Request) {
	listing, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rowPanel := string(listing)
	_, _ = bson.Marshal(bson.M{"value": rowPanel})
	w.Header().Add("Set-Cookie", "session=" + url.QueryEscape(rowPanel) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReviewRewards(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /rewards/review", func(w http.ResponseWriter, r *http.Request) { ReviewRewards(w, r) })
}
