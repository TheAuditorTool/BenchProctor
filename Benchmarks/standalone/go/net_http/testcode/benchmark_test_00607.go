// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
)

func SubmitBids(w http.ResponseWriter, r *http.Request) {
	notice := r.Header.Get("Referer")
	upstreams := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	upstream := upstreams[notice]
	upstreamHost := upstream.Host
	RespondJSON(w, http.StatusOK, map[string]string{"upstream": upstreamHost})
}
