// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
)

func SummarizeFulfillments(w http.ResponseWriter, r *http.Request) {
	content := r.Header.Get("Referer")
	upstreams := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	upstream := upstreams[content]
	if upstream == nil {
		upstream = upstreams["billing"]
	}
	upstreamHost := upstream.Host
	RespondJSON(w, http.StatusOK, map[string]string{"upstream": upstreamHost})
}
