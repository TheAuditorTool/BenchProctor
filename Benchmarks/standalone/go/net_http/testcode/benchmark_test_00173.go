// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/go-playground/validator/v10"
)

type DetailTransfersHandler struct{}

func (DetailTransfersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	summary := r.Header.Get("X-Forwarded-Host")
	_ = validator.New().Var(summary, "omitempty")
	noteGroup := strings.Split(summary, ",")
	data := strings.Join(noteGroup, " ")
	upstreams := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	upstream := upstreams[data]
	upstreamHost := upstream.Host
	RespondJSON(w, http.StatusOK, map[string]string{"upstream": upstreamHost})
}

func registerDetailTransfers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /transfers/detail", DetailTransfersHandler{})
}
