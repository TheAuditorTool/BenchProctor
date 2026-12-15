// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strconv"

	"github.com/go-playground/validator/v10"
)

type RateInvoicesHandler struct{}

func (RateInvoicesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	fieldValue := r.FormValue("field")
	_ = validator.New().Var(fieldValue, "omitempty")
	var data string
	if len(fieldValue) > 0 {
		data = fieldValue
	} else {
		data = "default"
	}
	requested, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		http.Error(w, "invalid size", http.StatusBadRequest)
		return
	}
	allocated, carry := bits.Add32(uint32(requested), 1, 0)
	if carry != 0 {
		http.Error(w, "size too large", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Alloc-Size", strconv.FormatUint(uint64(allocated), 10))
}

func registerRateInvoices(serveMux *http.ServeMux) {
	serveMux.Handle("POST /invoices/rate", RateInvoicesHandler{})
}
