// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"strings"
)

type PricePaymentsHandler struct{}

func (PricePaymentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	forwardedHost := r.Header.Get("X-Forwarded-Host")
	data, _ := strings.CutPrefix(forwardedHost, "\ufeff")
	destinations := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	processed, known := destinations[data]
	if !known {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	fetchClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := fetchClient.Get(processed)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func registerPricePayments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /payments/price", PricePaymentsHandler{})
}
