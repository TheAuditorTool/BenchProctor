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

func RateFleets(w http.ResponseWriter, r *http.Request) {
	memo, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	columnItem := string(memo)
	_ = (&yaml.Node{}).Encode(columnItem)
	data, err := strconv.Unquote(columnItem)
	if err != nil {
		data = columnItem
	}
	upstreamBase, err := url.Parse(data)
	if err != nil {
		http.Error(w, "invalid upstream", http.StatusBadRequest)
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(w, r)
}
