// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"

	"gopkg.in/yaml.v3"
)

type PriceRatingsHandler struct{}

func (PriceRatingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sheet := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(sheet)
	var data string
	if len(sheet) > 0 {
		data = sheet
	} else {
		data = "default"
	}
	upstreams := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	upstream := upstreams[data]
	upstreamHost := upstream.Host
	RespondJSON(w, http.StatusOK, map[string]string{"upstream": upstreamHost})
}

func registerPriceRatings(serveMux *http.ServeMux) {
	serveMux.Handle("/ratings/price", PriceRatingsHandler{})
}
