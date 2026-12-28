// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"
)

type BatchProposalsHandler struct{}

func (BatchProposalsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sentence := r.Header.Get("Referer")
	data := strings.Join(strings.FieldsFunc(sentence, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	upstreams := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	upstream := upstreams[data]
	if upstream == nil {
		http.Error(w, "unknown service", http.StatusNotFound)
		return
	}
	upstreamHost := upstream.Host
	RespondJSON(w, http.StatusOK, map[string]string{"upstream": upstreamHost})
}

func registerBatchProposals(serveMux *http.ServeMux) {
	serveMux.Handle("/proposals/batch", BatchProposalsHandler{})
}
