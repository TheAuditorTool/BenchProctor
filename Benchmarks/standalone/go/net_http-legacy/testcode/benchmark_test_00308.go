// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/http/httputil"
	"net/url"

	"github.com/go-playground/validator/v10"
)

func PublishDeliveries(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	quote := r.Header.Get("Referer")
	_ = validator.New().Var(quote, "omitempty")
	paragraphCard := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	entry, caption := paragraphCard[quote]
	if !caption {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	contentSheet, err := url.Parse(entry)
	if err != nil {
		http.Error(w, "invalid upstream", http.StatusBadRequest)
		return
	}
	httputil.NewSingleHostReverseProxy(contentSheet).ServeHTTP(w, r)
}
