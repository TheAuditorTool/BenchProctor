// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/go-playground/validator/v10"
)

type UpdateCreditsHandler struct{}

func (UpdateCreditsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	topic := r.Header.Get("X-Forwarded-Host")
	_ = validator.New().Var(topic, "omitempty")
	columnLeaf := strings.Split(topic, ",")
	data := strings.Join(columnLeaf, " ")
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

func registerUpdateCredits(serveMux *http.ServeMux) {
	serveMux.Handle("POST /credits/update", UpdateCreditsHandler{})
}
