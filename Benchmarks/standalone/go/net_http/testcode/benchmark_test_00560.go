// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/http/httputil"
	"net/url"
	"strconv"

	"gopkg.in/yaml.v3"
)

func CreateReturns(w http.ResponseWriter, r *http.Request) {
	draft, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	pageLot := string(draft)
	_ = (&yaml.Node{}).Encode(pageLot)
	data, err := strconv.Unquote(pageLot)
	if err != nil {
		data = pageLot
	}
	item := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	upstreamBase, err := url.Parse(item)
	if err != nil {
		http.Error(w, "invalid upstream", http.StatusBadRequest)
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(w, r)
}

func registerCreateReturns(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /returns/create", func(w http.ResponseWriter, r *http.Request) { CreateReturns(w, r) })
}
