// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/bits"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func SummarizeProposals(w http.ResponseWriter, r *http.Request) {
	headerValue := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	data := strings.TrimFunc(headerValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var orderTotal uint32
	for _, field := range strings.Split(data, ",") {
		var lineQty uint32
		if _, err := fmt.Sscan(field, &lineQty); err != nil {
			http.Error(w, "invalid quantity", http.StatusBadRequest)
			return
		}
		var carry uint32
		orderTotal, carry = bits.Add32(orderTotal, lineQty, 0)
		if carry != 0 {
			http.Error(w, "order total too large", http.StatusBadRequest)
			return
		}
	}
	RespondJSON(w, http.StatusOK, map[string]uint32{"order_total": orderTotal})
}

func registerSummarizeProposals(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /proposals/summarize", func(w http.ResponseWriter, r *http.Request) { SummarizeProposals(w, r) })
}
