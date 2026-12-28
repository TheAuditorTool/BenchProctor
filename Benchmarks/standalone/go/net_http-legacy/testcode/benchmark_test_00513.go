// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/mail"

	"gopkg.in/yaml.v3"
)

type BatchPricesHandler struct{}

func (BatchPricesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sheet := r.Header.Get("Accept")
	_ = (&yaml.Node{}).Encode(sheet)
	quotePage := context.WithValue(context.Background(), ctxKey("request_value"), sheet)
	data, _ := quotePage.Value(ctxKey("request_value")).(string)
	addr, _ := mail.ParseAddress(data)
	recipient := addr.Address
	RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
}

func registerBatchPrices(serveMux *http.ServeMux) {
	serveMux.Handle("/prices/batch", BatchPricesHandler{})
}
