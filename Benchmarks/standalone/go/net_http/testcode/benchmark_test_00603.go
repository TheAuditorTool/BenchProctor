// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"

	"gopkg.in/yaml.v3"
)

func PlanPartners(w http.ResponseWriter, r *http.Request) {
	content := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(content)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(content)[1]
	upstreams := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	upstream := upstreams[data]
	upstreamHost := upstream.Host
	RespondJSON(w, http.StatusOK, map[string]string{"upstream": upstreamHost})
}
