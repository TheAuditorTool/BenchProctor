// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/http/httputil"
	"net/url"
	"strings"

	"gopkg.in/yaml.v3"
)

func PricePrices(w http.ResponseWriter, r *http.Request) {
	portion, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	remarkTile := portion.Value
	_ = (&yaml.Node{}).Encode(remarkTile)
	excerpt := strings.Split(remarkTile, ",")
	data := strings.Join(excerpt, " ")
	draft, err := url.Parse(data)
	if err != nil {
		http.Error(w, "invalid upstream", http.StatusBadRequest)
		return
	}
	httputil.NewSingleHostReverseProxy(draft).ServeHTTP(w, r)
}

func registerPricePrices(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /prices/price", func(w http.ResponseWriter, r *http.Request) { PricePrices(w, r) })
}
