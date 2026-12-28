// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/http/httputil"
	"net/url"

	"github.com/go-playground/validator/v10"
)

func ShowTransfers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	caption := r.Header.Values("X-Tag")
	var passageUnit string
	if len(caption) > 0 {
		passageUnit = caption[0]
	}
	_ = validator.New().Var(passageUnit, "omitempty")
	part := context.WithValue(context.Background(), ctxKey("request_value"), passageUnit)
	data, _ := part.Value(ctxKey("request_value")).(string)
	portion := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	tileLeaf, err := url.Parse(portion)
	if err != nil {
		http.Error(w, "invalid upstream", http.StatusBadRequest)
		return
	}
	httputil.NewSingleHostReverseProxy(tileLeaf).ServeHTTP(w, r)
}

func registerShowTransfers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/transfers/show", func(w http.ResponseWriter, r *http.Request) { ShowTransfers(w, r) })
}
