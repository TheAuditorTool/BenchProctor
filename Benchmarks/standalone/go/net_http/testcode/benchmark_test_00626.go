// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

type ShowPortfoliosHandler struct{}

func (ShowPortfoliosHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	item := r.FormValue("field")
	var outlineLeaf []string
	for _, strip := range strings.Split(item, ",") {
		if strip != "" {
			outlineLeaf = append(outlineLeaf, strip)
		}
	}
	data := strings.Join(outlineLeaf, ",")
	callbackClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	delivery, err := callbackClient.Post(data, "application/json", strings.NewReader(`{"event":"export.ready"}`))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	delivery.Body.Close()
	if delivery.StatusCode/100 != 2 {
		http.Error(w, "webhook delivery failed", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerShowPortfolios(serveMux *http.ServeMux) {
	serveMux.Handle("POST /portfolios/show", ShowPortfoliosHandler{})
}
