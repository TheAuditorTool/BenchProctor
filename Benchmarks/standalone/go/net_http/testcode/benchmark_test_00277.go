// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/url"

	"gopkg.in/yaml.v3"
)

func UnlockReceipts(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(acceptValue)
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), acceptValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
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
