// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strings"
)

type ActivateWishlistsHandler struct{}

func (ActivateWishlistsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	posting := reqBody.Payload
	segments := strings.Split(posting, ",")
	data := strings.Join(segments, " ")
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", data)
}

func registerActivateWishlists(serveMux *http.ServeMux) {
	serveMux.Handle("POST /wishlists/activate", ActivateWishlistsHandler{})
}
