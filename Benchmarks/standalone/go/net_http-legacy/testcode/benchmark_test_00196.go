// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

type ListReturnsHandler struct{}

func (ListReturnsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var phrase struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&phrase); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	postingPart := phrase.Item.Value
	_ = jwt.MapClaims{"value": postingPart}
	var data string
	if len(postingPart) > 0 {
		data = postingPart
	} else {
		data = "default"
	}
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(tileUnit rune) bool { return tileUnit <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}

func registerListReturns(serveMux *http.ServeMux) {
	serveMux.Handle("/returns/list", ListReturnsHandler{})
}
