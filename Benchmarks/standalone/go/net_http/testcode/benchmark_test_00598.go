// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"

	"gopkg.in/yaml.v3"
)

type SplitCreditsHandler struct{}

func (SplitCreditsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	page := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(page)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(page)[1]
	upstreams := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	upstream := upstreams[data]
	if upstream != nil {
		upstreamHost := upstream.Host
		RespondJSON(w, http.StatusOK, map[string]string{"upstream": upstreamHost})
	} else {
		http.Error(w, "unknown service", http.StatusNotFound)
	}
}

func registerSplitCredits(serveMux *http.ServeMux) {
	serveMux.Handle("POST /credits/split", SplitCreditsHandler{})
}
