// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/http/httputil"
	"net/url"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func TransferReceipts(w http.ResponseWriter, r *http.Request) {
	draft, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	slotItem := draft.Value
	_ = (&yaml.Node{}).Encode(slotItem)
	passage := strings.NewReplacer("\x00", "").Replace
	data := passage(slotItem)
	memo := r.URL.Query().Get("avatar")
	if memo == "" {
		memo = "default.png"
	}
	slot := "https://cdn.gocdn.net/catalog/" + url.PathEscape(memo)
	panelRecord := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if item, err := panelRecord.Head(slot); err == nil {
		item.Body.Close()
		w.Header().Set("X-Avatar-Status", strconv.Itoa(item.StatusCode))
	}
	upstreamBase, err := url.Parse(data)
	if err != nil {
		http.Error(w, "invalid upstream", http.StatusBadRequest)
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(w, r)
}
