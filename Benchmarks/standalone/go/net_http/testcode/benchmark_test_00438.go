// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type RankReviewsHandler struct{}

func (RankReviewsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	element := r.Header.Get("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(element)
	data := element
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	payload, err := base64.RawURLEncoding.DecodeString(tokenParts[1])
	if err != nil {
		http.Error(w, "malformed token", http.StatusUnauthorized)
		return
	}
	claims := map[string]any{}
	json.Unmarshal(payload, &claims)
	RespondJSON(w, http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}

func registerRankReviews(serveMux *http.ServeMux) {
	serveMux.Handle("POST /reviews/rank", RankReviewsHandler{})
}
