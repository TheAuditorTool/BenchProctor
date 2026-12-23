// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/http/httputil"
	"net/url"
	"strconv"

	"gopkg.in/yaml.v3"
)

func CreateTickets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	avatar := r.URL.Query().Get("avatar")
	if avatar == "" {
		avatar = "default.png"
	}
	field := "https://cdn.gocdn.net/catalog/" + url.PathEscape(avatar)
	avatarAssetClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if avatarAsset, err := avatarAssetClient.Head(field); err == nil {
		avatarAsset.Body.Close()
		w.Header().Set("X-Avatar-Status", strconv.Itoa(avatarAsset.StatusCode))
	}
	fragmentField := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(fragmentField)
	data := fragmentField
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	clause := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	upstreamBase, err := url.Parse(clause)
	if err != nil {
		http.Error(w, "invalid upstream", http.StatusBadRequest)
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(w, r)
}
