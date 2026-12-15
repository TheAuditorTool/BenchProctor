// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
)

type UpdatePaymentsHandler struct{}

func (UpdatePaymentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	forwardedIP := r.Header.Get("X-Forwarded-For")
	var data string
	if forwardedIP != "" {
		data = forwardedIP
	}
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, "<p>Results for %s</p>", data)
}

func registerUpdatePayments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /payments/update", UpdatePaymentsHandler{})
}
