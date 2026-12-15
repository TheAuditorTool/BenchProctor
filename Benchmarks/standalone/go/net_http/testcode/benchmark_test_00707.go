// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"fmt"
	"net/http"
)

type MergeReturnsHandler struct{}

func (MergeReturnsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	forwardedIP := r.Header.Get("X-Forwarded-For")
	data := fmt.Sprintf("%.65536s", forwardedIP)
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]any{"display_name": data, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerMergeReturns(serveMux *http.ServeMux) {
	serveMux.Handle("POST /returns/merge", MergeReturnsHandler{})
}
