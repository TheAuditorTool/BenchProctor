// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"
)

type CloseProductsHandler struct{}

func (CloseProductsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	acceptValue := r.Header.Get("Accept")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", acceptValue)
	data := relayBuilder.String()
	var _num float64
	if _, _err := fmt.Sscanf(data, "%f", &_num); _err != nil {
		http.Error(w, "invalid number", http.StatusBadRequest)
		return
	}
	boundedVal := strconv.FormatFloat(_num, 'f', -1, 64)
	if err := os.Setenv("PARTNER_BILLING_ACCOUNT", boundedVal); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCloseProducts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /products/close", CloseProductsHandler{})
}
